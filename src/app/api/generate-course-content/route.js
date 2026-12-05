
import { getDb } from "@/lib/config/db";
import usersTable, { courseTable } from "@/lib/config/schema";
import { currentUser } from "@clerk/nextjs/server";

import { GoogleGenAI } from "@google/genai";
import axios from "axios";

import { and, eq, isNull } from "drizzle-orm";
import { NextResponse } from "next/server";

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
});

const PROMPT = `
You are an expert technical course content generator.

Generate detailed, structured educational content for the provided course chapter and topics.

IMPORTANT:
- Do NOT generate HTML, CSS, or Markdown.
- Generate ONLY valid structured JSON.
- Each section should focus on one specific topic.
- Keep the content educational, clear, detailed, and technically accurate.
- Create exactly one section object for each provided topic.
- Do not combine unrelated concepts into one section.
- Content should be suitable for the specified course level.
- Use practical examples when they improve understanding.
- Avoid unnecessary repetition.

RETURN JSON ONLY USING THIS EXACT SCHEMA:

{
  "chapterNumber": 1,
  "chapterTitle": "string",
  "chapterDescription": "string",
  "sections": [
    {
      "sectionNumber": 1,
      "title": "string",
      "subtitle": "string",
      "theory": "string",
      "codeExample": {
        "language": "string",
        "title": "string",
        "code": "string",
        "explanation": "string"
      }
    }
  ]
}

CODE GENERATION RULE:

The "codeExample" field is optional.

When code genuinely helps explain the topic, provide:
- language
- title
- code
- explanation

When code is not required, ALWAYS return:
"codeExample": null

CODE RULES:

1. Code must demonstrate ONLY the current topic.
2. Do not create unnecessarily large examples.
3. Do not introduce unrelated concepts.
4. The code field must contain ONLY source code.
5. Do NOT include Markdown code fences.
6. Use the programming language appropriate for the course.
7. For React.js, use JavaScript rather than treating React.js as a programming language.

CONTENT RULES:

1. "title" must contain the main topic name.
2. "subtitle" must briefly explain what the section teaches.
3. "theory" must contain a detailed educational explanation.
4. Use plain text for theory, subtitle, and explanation.
5. Follow the specified course difficulty level.
6. Do not generate content outside the requested chapter and topics.

COURSE:
{{COURSE_NAME}}

COURSE LEVEL:
{{COURSE_LEVEL}}

CHAPTER:
{{CHAPTER_DATA}}

Return ONLY valid JSON.
`;

export async function POST(req) {
    try {
        const db = getDb();

        // -----------------------------------------
        // 1. Authenticate user
        // -----------------------------------------

        const user = await currentUser();

        if (!user) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Unauthorized user",
                },
                { status: 401 }
            );
        }

        const email = user.primaryEmailAddress?.emailAddress;

        if (!email) {
            return NextResponse.json(
                {
                    success: false,
                    message: "User email not found",
                },
                { status: 400 }
            );
        }

        // -----------------------------------------
        // 2. Validate request
        // -----------------------------------------

        let body;

        try {
            body = await req.json();
        } catch {
            return NextResponse.json(
                {
                    success: false,
                    message: "Invalid request body",
                },
                { status: 400 }
            );
        }

        const { courseId } = body || {};

        if (!courseId || typeof courseId !== "string") {
            return NextResponse.json(
                {
                    success: false,
                    message: "Course ID is required",
                },
                { status: 400 }
            );
        }

        // -----------------------------------------
        // 3. Fetch course and verify ownership
        // -----------------------------------------

        const courseResult = await db
            .select()
            .from(courseTable)
            .where(
                and(
                    eq(courseTable.cid, courseId),
                    eq(courseTable.userEmail, email)
                )
            )
            .limit(1);

        if (courseResult.length === 0) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Course not found or you do not own this course.",
                    code: "COURSE_NOT_FOUND",
                },
                { status: 404 }
            );
        }

        const course = courseResult[0];

        // -----------------------------------------
        // 4. Check whether content is already generated
        // -----------------------------------------

        const isAlreadyGenerated =
            Array.isArray(course.courseContent) &&
            course.courseContent.length > 0;

        if (isAlreadyGenerated) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Course content has already been generated.",
                    code: "COURSE_ALREADY_GENERATED",
                },
                { status: 409 }
            );
        }

        // -----------------------------------------
        // 5. Get saved course layout
        // -----------------------------------------

        // Your layout API saves:
        // { course: { name, chapters, ... } }

        const savedCourse =
            course.courseJson?.course ?? course.courseJson;

        const chapters = savedCourse?.chapters;

        if (!Array.isArray(chapters) || chapters.length === 0) {
            return NextResponse.json(
                {
                    success: false,
                    message: "No chapters found in saved course layout.",
                },
                { status: 400 }
            );
        }

        const courseName = savedCourse.name || course.name;
        const courseLevel = savedCourse.level || course.level;

        if (!courseName) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Course name is missing.",
                },
                { status: 400 }
            );
        }

        // -----------------------------------------
        // 6. Generate content for every chapter
        // -----------------------------------------

        const promises = chapters.map(async (chapter) => {

            const chapterPrompt = PROMPT
                .replace("{{COURSE_NAME}}", courseName)
                .replace("{{COURSE_LEVEL}}", courseLevel || "beginner")
                .replace(
                    "{{CHAPTER_DATA}}",
                    JSON.stringify(chapter)
                );

            // Gemini generation
            const response = await ai.models.generateContent({
                model: "gemini-3.6-flash",

                config: {
                    responseMimeType: "application/json",
                },

                contents: [
                    {
                        role: "user",
                        parts: [
                            {
                                text: chapterPrompt,
                            },
                        ],
                    },
                ],
            });

            const rawResponse =
                response?.candidates?.[0]?.content?.parts
                    ?.map(part => part.text || "")
                    .join("");

            if (!rawResponse) {
                throw new Error(
                    `Empty Gemini response for chapter: ${chapter.chapterName}`
                );
            }

            // Parse Gemini response
            let courseData;

            try {
                courseData = JSON.parse(rawResponse);
            } catch {
                throw new Error(
                    `Invalid JSON generated for chapter: ${chapter.chapterName}`
                );
            }

            // YouTube videos
            const youtubeVideos = await GetYoutubeVideo(
                chapter.chapterTitle || chapter.chapterName
            );

            // Merge chapter content and videos
            return {
                ...courseData,
                youtubeVideos,
            };
        });

        const courseContent = await Promise.all(promises);

        // -----------------------------------------
        // 7. Save generated content to existing row
        // -----------------------------------------

        const updatedCourse = await db
            .update(courseTable)
            .set({
                courseContent,
            })
            .where(
                and(
                    eq(courseTable.cid, courseId),
                    eq(courseTable.userEmail, email),
                    isNull(courseTable.courseContent)
                )
            )
            .returning({
                cid: courseTable.cid,
            });

        if (updatedCourse.length === 0) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Course content was already generated or the course was modified. Please refresh.",
                    code: "COURSE_ALREADY_GENERATED",
                },
                { status: 409 }
            );
        }

        // -----------------------------------------
        // 8. Return response
        // -----------------------------------------

        return NextResponse.json(
            {
                success: true,
                message: "Course content generated successfully.",
                courseName,
                courseId,
                courseContent,
            },
            { status: 200 }
        );

    } catch (error) {
        console.error(
            "Generate course content error:",
            error
        );

        return NextResponse.json(
            {
                success: false,
                message: error?.message ||
                    "Failed to generate course content.",
            },
            { status: 500 }
        );
    }
}


// -----------------------------------------
// YouTube video search
// -----------------------------------------

const YOUTUBE_BASE_URL =
    "https://www.googleapis.com/youtube/v3/search";

const GetYoutubeVideo = async (topic) => {
    try {
        const params = {
            part: "snippet",
            q: `${topic} tutorial`,
            maxResults: 4,
            type: "video",
            videoDuration: "long",
            order: "relevance",
            key: process.env.YOUTUBE_API_KEY,
        };

        const resp = await axios.get(
            YOUTUBE_BASE_URL,
            { params }
        );

        const youtubeVideoListResp =
            resp.data?.items ?? [];

        return youtubeVideoListResp.map((item) => ({
            videoId: item.id?.videoId,
            title: item.snippet?.title,
            channelTitle: item.snippet?.channelTitle,
        }));

    } catch (error) {
        console.error(
            "YouTube API error:",
            error?.response?.data || error.message
        );

        return [];
    }
};