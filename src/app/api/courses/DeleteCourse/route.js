// "use server";

// import { getDb } from "@/lib/config/db";
// import { courseTable } from "@/lib/config/schema";
// import { currentUser } from "@clerk/nextjs/server";
// import { eq, and } from "drizzle-orm";

// export async function deleteCourse(id) {
//     try {
//         const db = getDb()
//         const user = await currentUser();

//         if (!user) {
//             return {
//                 success: false,
//                 message: "Unauthorized user",
//             };
//         }

//         const deletedCourse = await db
//             .delete(courseTable)
//             .where(
//                 and(
//                     eq(courseTable.cid, id),
//                     eq(courseTable.userEmail, user.primaryEmailAddress.emailAddress)
//                 )
//             )
//             .returning();

//         if (deletedCourse.length === 0) {
//             return {
//                 success: false,
//                 message: "Course not found",
//             };
//         }

//         return {
//             success: true,
//             message: "Course deleted successfully",
//         };
//     } catch (error) {
//         console.error("Delete course error:", error);

//         return {
//             success: false,
//             message: "Something went wrong",
//         };
//     }
// }




"use server";

import { getDb } from "@/lib/config/db";
import { courseTable, enrollCourseTable } from "@/lib/config/schema";
import { currentUser } from "@clerk/nextjs/server";
import { eq, and } from "drizzle-orm";

export async function deleteCourse(id) {
    try {
        const db = getDb();
        const user = await currentUser();

        if (!user) {
            return {
                success: false,
                message: "Unauthorized user",
            };
        }

        const email = user.primaryEmailAddress?.emailAddress;

        if (!email) {
            return {
                success: false,
                message: "User email not found",
            };
        }

        if (!id || typeof id !== "string") {
            return {
                success: false,
                message: "Invalid course ID",
            };
        }

        // Verify course ownership
        const [course] = await db
            .select({ cid: courseTable.cid })
            .from(courseTable)
            .where(
                and(
                    eq(courseTable.cid, id),
                    eq(courseTable.userEmail, email)
                )
            )
            .limit(1);

        if (!course) {
            return {
                success: false,
                message: "Course not found",
            };
        }

        // Check whether the course has enrollments
        const [enrollment] = await db
            .select({ id: enrollCourseTable.id })
            .from(enrollCourseTable)
            .where(eq(enrollCourseTable.cid, id))
            .limit(1);

        if (enrollment) {
            return {
                success: false,
                code: "COURSE_HAS_ENROLLMENTS",
                message: "This course has enrolled students and cannot be deleted.",
            };
        }

        // Delete the course
        await db
            .delete(courseTable)
            .where(
                and(
                    eq(courseTable.cid, id),
                    eq(courseTable.userEmail, email)
                )
            );

        return {
            success: true,
            message: "Course deleted successfully",
        };

    } catch (error) {
        console.error("Delete course error:", error);

        return {
            success: false,
            message: "Something went wrong",
        };
    }
}
