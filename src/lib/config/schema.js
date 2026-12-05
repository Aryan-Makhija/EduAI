import { primaryKey } from "drizzle-orm/gel-core";
import { boolean, integer, json, pgTable, time, varchar, timestamp, uniqueIndex } from "drizzle-orm/pg-core";

const usersTable = pgTable("users", {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    name: varchar({ length: 255 }).notNull(),
    email: varchar({ length: 255 }).notNull().unique(),
    // Current subscription plan
    plan: varchar({ length: 50 }).notNull().default("free"),
    subscriptionId: varchar(),
    TotalStudyTime: integer().default(0),

    // Temporary slots reserved while course layouts are generating
    reservedCourseSlots: integer().notNull().default(0)
});



export const courseTable = pgTable("courses", {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    cid: varchar().notNull().unique(),
    name: varchar(),
    description: varchar(),
    noOfChapters: integer().notNull(),
    includeVideo: boolean().default(false),
    level: varchar().notNull(),
    category: varchar(),
    courseJson: json(),
    courseContent: json(),
    userEmail: varchar("userEmail").references(() => usersTable.email).notNull()

})




export const enrollCourseTable = pgTable('enrollCourse', {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    cid: varchar('cid').references(() => courseTable.cid),
    userEmail: varchar("userEmail").references(() => usersTable.email).notNull(),
    completedChapters: json(),
    CourseStatus: varchar().default('In Progress')

})

export default usersTable




// Assumes usersTable is already defined above.

export const courseGenerationRequests = pgTable(
    "course_generation_requests",
    {
        id: integer()
            .primaryKey()
            .generatedAlwaysAsIdentity(),

        userEmail: varchar("userEmail")
            .notNull()
            .references(() => usersTable.email),

        requestId: varchar("requestId", { length: 36 })
            .notNull(),

        requestHash: varchar("requestHash", { length: 64 })
            .notNull(),

        courseId: varchar("courseId")
            .notNull(),

        status: varchar({ length: 20 })
            .notNull()
            .default("pending"),

        errorCode: varchar("errorCode", { length: 100 }),

        errorMessage: varchar("errorMessage"),

        createdAt: timestamp("createdAt", {
            withTimezone: true
        })
            .defaultNow()
            .notNull(),

        updatedAt: timestamp("updatedAt", {
            withTimezone: true
        })
            .defaultNow()
            .notNull()
    },
    (table) => [
        uniqueIndex("course_generation_user_request_unique")
            .on(table.userEmail, table.requestId)
    ]
);
