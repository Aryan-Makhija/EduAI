
"use server";

import { getDb } from "@/lib/config/db";
import { enrollCourseTable } from "@/lib/config/schema";
import { currentUser } from "@clerk/nextjs/server";
import { eq, and } from "drizzle-orm";

export async function deleteEnrollment(courseId) {
    try {
        const user = await currentUser();

        if (!user) {
            return {
                success: false,
                message: "Unauthorized user"
            };
        }

        const email = user.primaryEmailAddress?.emailAddress;

        if (!email) {
            return {
                success: false,
                message: "User email not found"
            };
        }

        if (!courseId || typeof courseId !== "string") {
            return {
                success: false,
                message: "Invalid course ID"
            };
        }

        const db = getDb();

        const deletedEnrollment = await db
            .delete(enrollCourseTable)
            .where(
                and(
                    eq(enrollCourseTable.cid, courseId),
                    eq(enrollCourseTable.userEmail, email)
                )
            )
            .returning({ id: enrollCourseTable.id });

        if (deletedEnrollment.length === 0) {
            return {
                success: false,
                message: "Enrollment not found"
            };
        }

        return {
            success: true,
            message: "Successfully unenrolled from course"
        };

    } catch (error) {
        console.error("Delete enrollment error:", error);

        return {
            success: false,
            message: "Something went wrong"
        };
    }
}
