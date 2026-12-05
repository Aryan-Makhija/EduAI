
// "use client";

// import { useEffect, useState } from "react";
// import axios from "axios";
// import {
//     BookOpen,
//     GraduationCap,
//     Layers,
//     RefreshCw,
//     Crown,
//     AlertCircle
// } from "lucide-react";

// export default function MyPlan() {
//     const [planData, setPlanData] = useState(null);
//     const [loading, setLoading] = useState(true);
//     const [error, setError] = useState("");

//     const fetchPlanUsage = async () => {
//         try {
//             setError("");
//             setLoading(true);

//             const response = await axios.get("/api/plan-usage");

//             if (response.data.success) {
//                 setPlanData(response.data);
//             }
//         } catch (err) {
//             console.error("Plan usage fetch error:", err);

//             setError(
//                 err.response?.data?.message ||
//                 "Unable to fetch your plan details."
//             );
//         } finally {
//             setLoading(false);
//         }
//     };

//     useEffect(() => {
//         fetchPlanUsage();
//     }, []);

//     const getPercentage = (used, limit) => {
//         if (!limit) return 0;
//         return Math.min((used / limit) * 100, 100);
//     };

//     const UsageCard = ({ title, used, limit, remaining, icon: Icon }) => {
//         const percentage = getPercentage(used, limit);
//         const isLimitReached = used >= limit;

//         return (
//             <div className="bg-white border rounded-xl p-5 shadow-sm">
//                 <div className="flex justify-between items-center">
//                     <div>
//                         <p className="text-gray-500 text-sm">{title}</p>
//                         <h2 className="text-2xl font-semibold mt-2">
//                             {used} / {limit}
//                         </h2>
//                     </div>

//                     <div className="p-3 bg-indigo-50 rounded-lg">
//                         <Icon className="text-indigo-600" size={24} />
//                     </div>
//                 </div>

//                 <div className="mt-5">
//                     <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
//                         <div
//                             className={`h-full rounded-full transition-all ${
//                                 isLimitReached
//                                     ? "bg-red-500"
//                                     : "bg-indigo-600"
//                             }`}
//                             style={{ width: `${percentage}%` }}
//                         />
//                     </div>

//                     <div className="flex justify-between mt-3 text-sm">
//                         <span className="text-gray-500">
//                             {percentage.toFixed(0)}% used
//                         </span>

//                         <span className={
//                             isLimitReached
//                                 ? "text-red-600 font-medium"
//                                 : "text-green-600 font-medium"
//                         }>
//                             {remaining} remaining
//                         </span>
//                     </div>
//                 </div>
//             </div>
//         );
//     };

//     if (loading && !planData) {
//         return (
//             <div className="min-h-[60vh] flex items-center justify-center">
//                 <div className="text-center">
//                     <RefreshCw className="animate-spin mx-auto text-indigo-600" size={30} />
//                     <p className="text-gray-500 mt-3">
//                         Loading your plan details...
//                     </p>
//                 </div>
//             </div>
//         );
//     }

//     if (error && !planData) {
//         return (
//             <div className="min-h-[60vh] flex flex-col items-center justify-center">
//                 <AlertCircle size={35} className="text-red-500" />
//                 <p className="text-gray-700 mt-3">{error}</p>

//                 <button
//                     onClick={fetchPlanUsage}
//                     className="mt-4 px-5 py-2 bg-indigo-600 text-white rounded-lg"
//                 >
//                     Try Again
//                 </button>
//             </div>
//         );
//     }

//     const { plan, usage } = planData;

//     return (
//         <div className="p-5 md:p-8 max-w-6xl mx-auto space-y-8">

//             {/* Header */}
//             <div className="flex flex-wrap justify-between items-center gap-4">
//                 <div>
//                     <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
//                         My Plan
//                     </h1>

//                     <p className="text-gray-500 mt-1">
//                         Track your subscription and resource usage.
//                     </p>
//                 </div>

//                 <button
//                     onClick={fetchPlanUsage}
//                     disabled={loading}
//                     className="flex items-center gap-2 px-4 py-2 border rounded-lg hover:bg-gray-50 disabled:opacity-50"
//                 >
//                     <RefreshCw
//                         size={17}
//                         className={loading ? "animate-spin" : ""}
//                     />
//                     Refresh
//                 </button>
//             </div>

//             {/* Current Plan */}
//             <div className="bg-gradient-to-r from-indigo-600 to-violet-600 rounded-2xl p-6 md:p-8 text-white shadow-md">
//                 <div className="flex justify-between items-center">
//                     <div>
//                         <p className="text-indigo-100 text-sm">
//                             CURRENT SUBSCRIPTION
//                         </p>

//                         <h2 className="text-3xl font-bold mt-2">
//                             {plan.name} Plan
//                         </h2>

//                         <p className="text-indigo-100 mt-2">
//                             Your current available resources and limits.
//                         </p>
//                     </div>

//                     <div className="hidden sm:flex bg-white/15 p-4 rounded-xl">
//                         <Crown size={36} />
//                     </div>
//                 </div>
//             </div>

//             {/* Usage Overview */}
//             <section>
//                 <div className="mb-5">
//                     <h2 className="text-xl font-semibold text-gray-900">
//                         Usage Overview
//                     </h2>

//                     <p className="text-gray-500 text-sm mt-1">
//                         Monitor how much of your plan you have used.
//                     </p>
//                 </div>

//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
//                     <UsageCard
//                         title="Course Creation"
//                         used={usage.courses.used}
//                         limit={usage.courses.limit}
//                         remaining={usage.courses.remaining}
//                         icon={BookOpen}
//                     />

//                     <UsageCard
//                         title="Course Enrollments"
//                         used={usage.enrollments.used}
//                         limit={usage.enrollments.limit}
//                         remaining={usage.enrollments.remaining}
//                         icon={GraduationCap}
//                     />
//                 </div>
//             </section>

//             {/* Other Limits */}
//             <section>
//                 <h2 className="text-xl font-semibold text-gray-900 mb-5">
//                     Plan Features
//                 </h2>

//                 <div className="bg-white border rounded-xl p-5 flex items-center justify-between gap-4 shadow-sm">
//                     <div className="flex items-center gap-3">
//                         <div className="p-3 bg-indigo-50 rounded-lg">
//                             <Layers size={23} className="text-indigo-600" />
//                         </div>

//                         <div>
//                             <h3 className="font-semibold text-gray-900">
//                                 Maximum Chapters Per Course
//                             </h3>

//                             <p className="text-gray-500 text-sm">
//                                 Maximum chapters allowed in a single course.
//                             </p>
//                         </div>
//                     </div>

//                     <span className="text-xl font-bold text-gray-900">
//                         {usage.chaptersPerCourse.limit}
//                     </span>
//                 </div>
//             </section>

//             {/* Upgrade Placeholder */}
//             <section className="bg-indigo-50 border border-indigo-100 rounded-xl p-6">
//                 <h2 className="text-lg font-semibold text-indigo-900">
//                     Need more resources?
//                 </h2>

//                 <p className="text-indigo-700 text-sm mt-2">
//                     We are working on paid plans with higher course creation
//                     and enrollment limits. Stay tuned!
//                 </p>

//                 <span className="inline-block mt-4 px-4 py-2 bg-white text-indigo-700 rounded-lg text-sm font-medium">
//                     Paid Plans Coming Soon
//                 </span>
//             </section>
//         </div>
//     );
// }


"use client"

import { useEffect, useState } from "react"
import axios from "axios"
import {
    BookOpen,
    GraduationCap,
    Layers,
    RefreshCw,
    Crown,
    AlertCircle,
    Sparkles,
} from "lucide-react"
import WorkspaceNavbar from "@/components/WorkspceComponents/Navbar"

export default function MyPlan() {
    const [planData, setPlanData] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")

    const fetchPlanUsage = async () => {
        try {
            setError("")
            setLoading(true)

            const response = await axios.get("/api/plan-usage")

            if (response.data.success) {
                setPlanData(response.data)
            }
        } catch (err) {
            console.error("Plan usage fetch error:", err)

            setError(
                err.response?.data?.message || "Unable to fetch your plan details."
            )
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchPlanUsage()
    }, [])

    const getPercentage = (used, limit) => {
        if (!limit) return 0
        return Math.min((used / limit) * 100, 100)
    }

    const UsageCard = ({ title, used, limit, remaining, icon: Icon }) => {
        const percentage = getPercentage(used, limit)
        const isLimitReached = used >= limit

        return (



            <div className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-sm hover:border-amber-200/90 transition-colors">
                <div className="flex justify-between items-start gap-4">
                    <div>
                        <p className="text-slate-500 text-sm font-medium">{title}</p>
                        <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-1.5 tracking-tight">
                            {used}{" "}
                            <span className="text-base font-semibold text-slate-400">
                                / {limit}
                            </span>
                        </h2>
                    </div>

                    <div className="p-3 bg-amber-50 border border-amber-200/70 rounded-xl">
                        <Icon className="text-amber-600" size={22} />
                    </div>
                </div>

                <div className="mt-5">
                    <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                        <div
                            className={`h-full rounded-full transition-all duration-300 ${isLimitReached
                                ? "bg-red-500"
                                : "bg-gradient-to-r from-amber-500 to-amber-600"
                                }`}
                            style={{ width: `${percentage}%` }}
                        />
                    </div>

                    <div className="flex justify-between items-center mt-3 text-xs sm:text-sm">
                        <span className="text-slate-500 font-medium">
                            {percentage.toFixed(0)}% used
                        </span>

                        <span
                            className={
                                isLimitReached
                                    ? "text-red-600 font-semibold"
                                    : "text-green-600 font-semibold"
                            }
                        >
                            {remaining} remaining
                        </span>
                    </div>
                </div>
            </div>

        )
    }

    if (loading && !planData) {
        return (
            <div className="min-h-[60vh] flex items-center justify-center">
                <div className="text-center">
                    <RefreshCw
                        className="animate-spin mx-auto text-amber-600"
                        size={30}
                    />
                    <p className="text-slate-500 text-sm font-medium mt-3">
                        Loading your plan details...
                    </p>
                </div>
            </div>
        )
    }

    if (error && !planData) {
        return (
            <div className="min-h-[60vh] flex flex-col items-center justify-center px-4 text-center">
                <div className="p-3.5 rounded-2xl bg-red-50 border border-red-200/70">
                    <AlertCircle size={30} className="text-red-500" />
                </div>
                <p className="text-slate-700 font-medium mt-3">{error}</p>

                <button
                    type="button"
                    onClick={fetchPlanUsage}
                    className="mt-4 px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold rounded-full transition-colors cursor-pointer"
                >
                    Try Again
                </button>
            </div>
        )
    }

    const { plan, usage } = planData

    return (
        <div>

            <WorkspaceNavbar></WorkspaceNavbar>
            <div className="p-5 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-8">
                {/* Header */}
                <div className="flex flex-wrap justify-between items-center gap-4">
                    <div>
                        <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900">
                            My <span className="text-amber-600">Plan</span>
                        </h1>
                        <p className="text-slate-500 text-sm mt-1">
                            Track your workspace subscription and resource usage.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={fetchPlanUsage}
                        disabled={loading}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 hover:text-slate-900 text-sm font-semibold shadow-sm transition-all disabled:opacity-50 cursor-pointer"
                    >
                        <RefreshCw
                            size={16}
                            className={`text-amber-600 ${loading ? "animate-spin" : ""}`}
                        />
                        <span>Refresh</span>
                    </button>
                </div>

                {/* Current Plan Banner */}
                <div className="relative overflow-hidden bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 text-white shadow-sm">
                    <div className="relative z-10 flex justify-between items-center gap-6">
                        <div>
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/15 text-amber-300 border border-amber-400/30">
                                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                                CURRENT SUBSCRIPTION
                            </span>

                            <h2 className="text-2xl sm:text-3xl font-black tracking-tight mt-3">
                                {plan.name} <span className="text-amber-400">Plan</span>
                            </h2>

                            <p className="text-slate-300 text-sm mt-1.5">
                                Your current available workspace resources and usage limits.
                            </p>
                        </div>

                        <div className="hidden sm:flex bg-amber-500/15 border border-amber-400/25 p-4 rounded-2xl text-amber-400">
                            <Crown size={34} />
                        </div>
                    </div>
                </div>

                {/* Usage Overview */}
                <section>
                    <div className="mb-5">
                        <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                            Usage Overview
                        </h2>
                        <p className="text-slate-500 text-sm mt-0.5">
                            Monitor how much of your plan allowance you have used.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <UsageCard
                            title="Course Creation"
                            used={usage.courses.used}
                            limit={usage.courses.limit}
                            remaining={usage.courses.remaining}
                            icon={BookOpen}
                        />

                        <UsageCard
                            title="Course Enrollments"
                            used={usage.enrollments.used}
                            limit={usage.enrollments.limit}
                            remaining={usage.enrollments.remaining}
                            icon={GraduationCap}
                        />
                    </div>
                </section>

                {/* Plan Features */}
                <section>
                    <h2 className="text-lg sm:text-xl font-bold text-slate-900 mb-4">
                        Plan Features
                    </h2>

                    <div className="bg-white border border-slate-200/80 rounded-2xl p-5 sm:p-6 flex items-center justify-between gap-4 shadow-sm">
                        <div className="flex items-center gap-3.5">
                            <div className="p-3 bg-amber-50 border border-amber-200/70 rounded-xl">
                                <Layers size={22} className="text-amber-600" />
                            </div>

                            <div>
                                <h3 className="font-bold text-slate-900 text-sm sm:text-base">
                                    Maximum Chapters Per Course
                                </h3>
                                <p className="text-slate-500 text-xs sm:text-sm mt-0.5">
                                    Maximum chapters allowed when generating a single course.
                                </p>
                            </div>
                        </div>

                        <span className="px-3.5 py-1.5 rounded-full bg-amber-50 border border-amber-200/80 text-lg sm:text-xl font-black text-amber-700">
                            {usage.chaptersPerCourse.limit}
                        </span>
                    </div>
                </section>

                {/* Upgrade Callout */}
                <section className="bg-amber-50/70 border border-amber-200/80 rounded-2xl p-6">
                    <h2 className="text-lg font-bold text-slate-900">
                        Need higher limits?
                    </h2>

                    <p className="text-slate-600 text-sm mt-1.5">
                        We are building paid plans with expanded course generation and
                        enrollment limits for active learners and creators.
                    </p>

                    <span className="inline-flex items-center gap-1.5 mt-4 px-4 py-2 rounded-full bg-white border border-amber-200 text-amber-800 text-xs sm:text-sm font-semibold shadow-2xs">
                        <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                        Paid Plans Coming Soon
                    </span>
                </section>
            </div>
        </div>
    )
}