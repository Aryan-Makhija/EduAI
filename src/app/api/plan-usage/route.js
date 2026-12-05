
import { getDb } from "@/lib/config/db";
import { PLAN_LIMITS } from "@/lib/config/plans";
// import {
//     usersTable,
//     courseTable,
//     enrollCourseTable
// } from "@/lib/config/schema";

// import { PLAN_LIMITS } from "@/lib/config/plan-limits";
import usersTable, { courseTable, enrollCourseTable } from "@/lib/config/schema";

import { currentUser } from "@clerk/nextjs/server";
import { count, eq } from "drizzle-orm";
import { NextResponse } from "next/server";

export async function GET() {
    try {
        // 1. Authenticate user
        const user = await currentUser();

        if (!user) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Unauthorized user"
                },
                { status: 401 }
            );
        }

        const email = user.primaryEmailAddress?.emailAddress;

        if (!email) {
            return NextResponse.json(
                {
                    success: false,
                    message: "User email not found"
                },
                { status: 400 }
            );
        }

        const db = getDb();

        // 2. Fetch user's plan
        const [dbUser] = await db
            .select({
                plan: usersTable.plan
            })
            .from(usersTable)
            .where(eq(usersTable.email, email))
            .limit(1);

        if (!dbUser) {
            return NextResponse.json(
                {
                    success: false,
                    message: "User record not found"
                },
                { status: 404 }
            );
        }

        // 3. Get plan configuration
        const planConfig = PLAN_LIMITS[dbUser.plan];

        if (!planConfig) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Invalid subscription plan"
                },
                { status: 400 }
            );
        }

        const limits = planConfig.limits;

        // 4. Count created courses
        const [courseResult] = await db
            .select({
                total: count()
            })
            .from(courseTable)
            .where(eq(courseTable.userEmail, email));

        // 5. Count enrollments
        const [enrollmentResult] = await db
            .select({
                total: count()
            })
            .from(enrollCourseTable)
            .where(eq(enrollCourseTable.userEmail, email));

        const coursesUsed = Number(courseResult?.total ?? 0);
        const enrollmentsUsed = Number(enrollmentResult?.total ?? 0);

        // 6. Prepare response
        return NextResponse.json({
            success: true,

            plan: {
                key: dbUser.plan,
                name: planConfig.name
            },

            usage: {
                courses: {
                    used: coursesUsed,
                    limit: limits.maxCourses,
                    remaining: Math.max(
                        limits.maxCourses - coursesUsed,
                        0
                    )
                },

                enrollments: {
                    used: enrollmentsUsed,
                    limit: limits.maxEnrollments,
                    remaining: Math.max(
                        limits.maxEnrollments - enrollmentsUsed,
                        0
                    )
                },

                chaptersPerCourse: {
                    limit: limits.maxChaptersPerCourse
                }
            }
        });

    } catch (error) {
        console.error("Plan usage API error:", error);

        return NextResponse.json(
            {
                success: false,
                message: "Failed to fetch plan usage"
            },
            { status: 500 }
        );
    }
}
