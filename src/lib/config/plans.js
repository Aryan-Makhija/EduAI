export const PLAN_LIMITS = {
    free: {
        name: "Free",

        limits: {
            maxCourses: 2,
            maxChaptersPerCourse: 10,
            maxEnrollments: 2
        }
    }
};


export function getPlanLimits(plan) {
    return PLAN_LIMITS[plan] || PLAN_LIMITS.free;
}