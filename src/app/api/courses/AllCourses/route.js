import { getDb } from "@/lib/config/db";
import { courseTable } from "@/lib/config/schema";
import { desc, isNotNull, sql, and } from "drizzle-orm";
import { NextResponse } from "next/server";

export async function GET(req) {
    try {
        const db = getDb();

        const result = await db
            .select()
            .from(courseTable)
            .where(
                and(
                    isNotNull(courseTable.courseContent),
                    sql`jsonb_typeof(${courseTable.courseContent}::jsonb) = 'array'`,
                    sql`jsonb_array_length(${courseTable.courseContent}::jsonb) > 0`
                )
            )
            .orderBy(desc(courseTable.id));

        return NextResponse.json(result);

    } catch (error) {
        console.error("All courses fetch error:", error);

        return NextResponse.json(
            {
                success: false,
                message: "Failed to fetch courses"
            },
            { status: 500 }
        );
    }
}