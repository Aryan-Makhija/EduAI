import { getDb } from "@/lib/config/db"
import { courseTable } from "@/lib/config/schema"
import { currentUser } from "@clerk/nextjs/server"
import { desc, eq, ne, sql } from "drizzle-orm"
import { NextResponse } from "next/server"

export async function GET(req) {
    const db = getDb()

    const result = await db.select().from(courseTable).orderBy(desc(courseTable.id))

    return NextResponse.json(result)
}