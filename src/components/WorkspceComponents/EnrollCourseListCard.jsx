
// "use client"

// import React from 'react'
// import Link from 'next/link'
// import { motion } from 'framer-motion'
// import { BookOpen, PlayCircle, Trophy, Sparkles, Clock, CheckCircle2 } from 'lucide-react'
// import { Button } from '../ui/button'
// import { Progress } from '../ui/progress'

// const EnrollCourseListCard = ({ course, enrollcourse }) => {
//   // Safe calculation for course progress percentage


//   const completedCount = enrollcourse?.completedChapters?.length || 0
//   const totalChapters = course?.courseContent?.length || course?.courseJson?.course?.chapters?.length || 1

//   const calculateProgress = () => {
//     if (!totalChapters || totalChapters === 0) return 0
//     const rawProgress = Math.round((completedCount / totalChapters) * 100)
//     return Math.min(Math.max(rawProgress, 0), 100)
//   }

//   const progressPercent = calculateProgress()
//   const courseJson = course?.courseJson?.course || course
//   const isCompleted = progressPercent === 100

//   return (
//     <motion.div
//       whileHover={{ y: -6 }}
//       transition={{ duration: 0.25, ease: "easeOut" }}
//       className="group bg-white border border-slate-200/80 hover:border-amber-400/60 rounded-3xl shadow-sm hover:shadow-xl hover:shadow-slate-900/10 transition-all flex flex-col overflow-hidden relative min-w-0"
//     >
//       {/* CARD HEADER / POSTER - DEEP SLATE WITH ELECTRIC AMBER & ORANGE ACCENTS */}
//       <div className="h-44 sm:h-48 bg-slate-900 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 p-5 flex flex-col justify-between text-white relative overflow-hidden shrink-0 border-b border-slate-800">
//         {/* Subtle Pattern & Electric Amber Glow */}
//         <div className="absolute inset-0 bg-[radial-gradient(#f59e0b_1px,transparent_1px)] [background-size:20px_20px] opacity-10" />
//         <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-gradient-to-tr from-amber-500/25 to-orange-500/20 rounded-full blur-2xl group-hover:scale-125 transition-transform duration-500" />
//         <div className="absolute -top-12 -left-12 w-32 h-32 bg-amber-400/10 rounded-full blur-xl" />

//         {/* TOP HEADER BADGES */}
//         <div className="relative z-10 flex items-center justify-between gap-2">
//           <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold tracking-wide bg-amber-400/10 backdrop-blur-md text-amber-300 border border-amber-400/25">
//             <Sparkles className="w-3 h-3 text-amber-400" />
//             <span>{courseJson?.level || "Interactive"}</span>
//           </span>

//           {isCompleted ? (
//             <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-500/20 backdrop-blur-md text-emerald-400 border border-emerald-500/30">
//               <CheckCircle2 className="w-3.5 h-3.5" />
//               <span>Completed</span>
//             </span>
//           ) : (
//             <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-slate-800/90 backdrop-blur-md text-amber-300 border border-slate-700">
//               <Clock className="w-3.5 h-3.5 text-amber-400" />
//               <span>{courseJson?.duration || "Self-Paced"}</span>
//             </span>
//           )}
//         </div>

//         {/* POSTER TITLE OVERLAY */}
//         <div className="relative z-10 space-y-1">
//           <p className="text-[10px] uppercase font-bold text-amber-400 tracking-widest">Enrolled Course</p>
//           <h3 className="text-lg sm:text-xl font-extrabold line-clamp-2 leading-snug drop-shadow-sm text-white">
//             {course?.name || courseJson?.name}
//           </h3>
//         </div>
//       </div>

//       {/* CARD BODY */}
//       <div className="p-5 sm:p-6 flex flex-col justify-between flex-1 space-y-5">

//         {/* DESCRIPTION */}
//         <p className="text-slate-600 text-xs sm:text-sm line-clamp-2 leading-relaxed">
//           {courseJson?.description || "Continue mastering your modules with step-by-step interactive guidance."}
//         </p>

//         {/* PROGRESS METRIC BAR */}
//         <div className="space-y-2.5 bg-slate-50 p-3.5 rounded-2xl border border-slate-200/80">
//           <div className="flex justify-between items-center text-xs font-bold">
//             <span className="text-slate-800 flex items-center gap-1.5">
//               <Trophy className="w-3.5 h-3.5 text-amber-500" />
//               Course Progress
//             </span>
//             <span className="text-amber-600 font-extrabold">{progressPercent}%</span>
//           </div>

//           <Progress
//             value={progressPercent}
//             className="h-2 bg-slate-200/80 [&>div]:bg-gradient-to-r [&>div]:from-amber-400 [&>div]:via-amber-500 [&>div]:to-orange-500 rounded-full"
//           />

//           <div className="flex justify-between text-[11px] text-slate-500 font-medium pt-0.5">
//             <span>{completedCount} of {totalChapters} chapters complete</span>
//           </div>
//         </div>

//         {/* METRICS & ACTION BUTTON */}
//         <div className="pt-1 flex flex-col gap-4 mt-auto">
//           <div className="flex items-center justify-between text-xs text-slate-600 font-medium px-1">
//             <div className="flex items-center gap-1.5">
//               <BookOpen className="w-4 h-4 text-amber-500" />
//               <span>{totalChapters} Chapters</span>
//             </div>
//             <span className="text-slate-300">•</span>
//             <span className="text-amber-600 font-semibold">AI Assistant Enabled</span>
//           </div>

//           {
//             course?.courseContent == null ? <Link href={`/workspace/edit-course/${course?.cid || course?.id}`} className="w-full">
//               <Button
//                 className="w-full py-5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-md shadow-slate-900/10 group-hover:shadow-lg transition-all active:scale-[0.99]"
//               >
//                 <PlayCircle className="w-4 h-4 text-amber-400" />
//                 <span>{isCompleted ? "Review Course" : "Continue Learning"}</span>
//               </Button>
//             </Link> : <Link href={`/workspace/view-course/${course?.cid || course?.id}`} className="w-full">
//               <Button
//                 className="w-full py-5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-md shadow-slate-900/10 group-hover:shadow-lg transition-all active:scale-[0.99]"
//               >
//                 <PlayCircle className="w-4 h-4 text-amber-400" />
//                 <span>{isCompleted ? "Review Course" : "Continue Learning"}</span>
//               </Button>
//             </Link>

//           }

//         </div>

//       </div>
//     </motion.div>
//   )
// }

// export default EnrollCourseListCard

"use client"

import React, { useState, useTransition } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { toast } from "sonner"
import {
  BookOpen,
  PlayCircle,
  Trophy,
  Sparkles,
  Clock,
  CheckCircle2,
  LogOut,
  AlertTriangle,
  Loader2,
  X,
} from "lucide-react"
import { Button } from "../ui/button"
import { Progress } from "../ui/progress"
import { deleteEnrollment } from "@/app/api/enroll-course/delete-enrollment/deleteEnrollment"

const EnrollCourseListCard = ({ course, enrollcourse, onUnenrollSuccess }) => {
  const [showUnenrollModal, setShowUnenrollModal] = useState(false)
  const [errorMsg, setErrorMsg] = useState("")
  const [isPending, startTransition] = useTransition()
  const router = useRouter()

  const completedCount = enrollcourse?.completedChapters?.length || 0
  const totalChapters =
    course?.courseContent?.length ||
    course?.courseJson?.course?.chapters?.length ||
    1

  const calculateProgress = () => {
    if (!totalChapters || totalChapters === 0) return 0
    const rawProgress = Math.round((completedCount / totalChapters) * 100)
    return Math.min(Math.max(rawProgress, 0), 100)
  }

  const progressPercent = calculateProgress()
  const courseJson = course?.courseJson?.course || course
  const isCompleted = progressPercent === 100
  const courseIdentifier = course?.cid || course?.id

  const handleConfirmUnenroll = () => {
    setErrorMsg("")

    startTransition(async () => {
      const result = await deleteEnrollment(courseIdentifier)

      if (result?.success) {
        setShowUnenrollModal(false)
        toast.success("User unenrolled successfully")

        if (onUnenrollSuccess) {
          onUnenrollSuccess(courseIdentifier)
        }

        router.push("/workspace")
        router.refresh()
      } else {
        const message =
          result?.message || "Something went wrong while unenrolling."
        setErrorMsg(message)
        toast.error(message)
      }
    })
  }

  return (
    <>
      <motion.div
        whileHover={{ y: -6 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        className="group bg-white border border-slate-200/80 hover:border-amber-400/60 rounded-3xl shadow-sm hover:shadow-xl hover:shadow-slate-900/10 transition-all flex flex-col overflow-hidden relative min-w-0"
      >
        {/* CARD HEADER / POSTER */}
        <div className="h-44 sm:h-48 bg-slate-900 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 p-5 flex flex-col justify-between text-white relative overflow-hidden shrink-0 border-b border-slate-800">
          <div className="absolute inset-0 bg-[radial-gradient(#f59e0b_1px,transparent_1px)] [background-size:20px_20px] opacity-10" />
          <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-gradient-to-tr from-amber-500/25 to-orange-500/20 rounded-full blur-2xl group-hover:scale-125 transition-transform duration-500" />
          <div className="absolute -top-12 -left-12 w-32 h-32 bg-amber-400/10 rounded-full blur-xl" />

          {/* TOP HEADER BADGES */}
          <div className="relative z-10 flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold tracking-wide bg-amber-400/10 backdrop-blur-md text-amber-300 border border-amber-400/25">
              <Sparkles className="w-3 h-3 text-amber-400" />
              <span>{courseJson?.level || "Interactive"}</span>
            </span>

            {isCompleted ? (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-500/20 backdrop-blur-md text-emerald-400 border border-emerald-500/30">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Completed</span>
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-slate-800/90 backdrop-blur-md text-amber-300 border border-slate-700">
                <Clock className="w-3.5 h-3.5 text-amber-400" />
                <span>{courseJson?.duration || "Self-Paced"}</span>
              </span>
            )}
          </div>

          {/* POSTER TITLE OVERLAY */}
          <div className="relative z-10 space-y-1">
            <p className="text-[10px] uppercase font-bold text-amber-400 tracking-widest">
              Enrolled Course
            </p>
            <h3 className="text-lg sm:text-xl font-extrabold line-clamp-2 leading-snug drop-shadow-sm text-white">
              {course?.name || courseJson?.name}
            </h3>
          </div>
        </div>

        {/* CARD BODY */}
        <div className="p-5 sm:p-6 flex flex-col justify-between flex-1 space-y-5">
          {/* DESCRIPTION */}
          <p className="text-slate-600 text-xs sm:text-sm line-clamp-2 leading-relaxed">
            {courseJson?.description ||
              "Continue mastering your modules with step-by-step interactive guidance."}
          </p>

          {/* PROGRESS METRIC BAR */}
          <div className="space-y-2.5 bg-slate-50 p-3.5 rounded-2xl border border-slate-200/80">
            <div className="flex justify-between items-center text-xs font-bold">
              <span className="text-slate-800 flex items-center gap-1.5">
                <Trophy className="w-3.5 h-3.5 text-amber-500" />
                Course Progress
              </span>
              <span className="text-amber-600 font-extrabold">
                {progressPercent}%
              </span>
            </div>

            <Progress
              value={progressPercent}
              className="h-2 bg-slate-200/80 [&>div]:bg-gradient-to-r [&>div]:from-amber-400 [&>div]:via-amber-500 [&>div]:to-orange-500 rounded-full"
            />

            <div className="flex justify-between text-[11px] text-slate-500 font-medium pt-0.5">
              <span>
                {completedCount} of {totalChapters} chapters complete
              </span>
            </div>
          </div>

          {/* METRICS & ACTION BUTTONS */}
          <div className="pt-1 flex flex-col gap-4 mt-auto">
            <div className="flex items-center justify-between text-xs text-slate-600 font-medium px-1">
              <div className="flex items-center gap-1.5">
                <BookOpen className="w-4 h-4 text-amber-500" />
                <span>{totalChapters} Chapters</span>
              </div>
              <span className="text-slate-300">•</span>
              <span className="text-amber-600 font-semibold">
                AI Assistant Enabled
              </span>
            </div>

            <div className="flex items-center gap-2.5">
              {course?.courseContent == null ? (
                <Link
                  href={`/workspace/edit-course/${courseIdentifier}`}
                  className="flex-1"
                >
                  <Button className="w-full py-5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-md shadow-slate-900/10 group-hover:shadow-lg transition-all active:scale-[0.99]">
                    <PlayCircle className="w-4 h-4 text-amber-400" />
                    <span>
                      {isCompleted ? "Review Course" : "Continue Learning"}
                    </span>
                  </Button>
                </Link>
              ) : (
                <Link
                  href={`/workspace/view-course/${courseIdentifier}`}
                  className="flex-1"
                >
                  <Button className="w-full py-5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-md shadow-slate-900/10 group-hover:shadow-lg transition-all active:scale-[0.99]">
                    <PlayCircle className="w-4 h-4 text-amber-400" />
                    <span>
                      {isCompleted ? "Review Course" : "Continue Learning"}
                    </span>
                  </Button>
                </Link>
              )}

              {/* Unenroll Trigger Button */}
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setErrorMsg("")
                  setShowUnenrollModal(true)
                }}
                title="Unenroll from course"
                aria-label="Unenroll from course"
                className="py-5 px-3.5 rounded-2xl border-slate-200 text-slate-500 hover:text-red-600 hover:bg-red-50 hover:border-red-200 transition-colors shrink-0 cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </motion.div>

      {/* DANGER CONFIRMATION MODAL */}
      <AnimatePresence>
        {showUnenrollModal && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm"
            onClick={() => !isPending && setShowUnenrollModal(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.18 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="unenroll-modal-title"
              className="w-full max-w-md bg-white border border-slate-200 rounded-3xl p-6 shadow-2xl space-y-5"
            >
              {/* Modal Top Bar */}
              <div className="flex items-start justify-between gap-4">
                <div className="w-12 h-12 rounded-2xl bg-red-50 border border-red-200/80 flex items-center justify-center text-red-600 shrink-0">
                  <AlertTriangle className="w-6 h-6" />
                </div>

                <button
                  type="button"
                  disabled={isPending}
                  onClick={() => setShowUnenrollModal(false)}
                  aria-label="Close modal"
                  className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors disabled:opacity-50 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Warning Message */}
              <div className="space-y-2">
                <h3
                  id="unenroll-modal-title"
                  className="text-xl font-black text-slate-900 tracking-tight"
                >
                  Unenroll from Course?
                </h3>

                <p className="text-sm text-slate-600 leading-relaxed">
                  You are about to unenroll from{" "}
                  <span className="font-bold text-slate-900">
                    {course?.name || courseJson?.name}
                  </span>
                  .
                </p>

                <div className="p-3.5 rounded-2xl bg-red-50/80 border border-red-200/80 text-xs sm:text-sm text-red-800 font-medium leading-relaxed">
                  <strong>Warning:</strong> Your completed chapters and course
                  progress ({progressPercent}% completed) will permanently
                  disappear and cannot be recovered.
                </div>
              </div>

              {errorMsg && (
                <p className="text-xs font-semibold text-red-600 bg-red-50 border border-red-200 rounded-xl px-3 py-2">
                  {errorMsg}
                </p>
              )}

              {/* Modal Actions */}
              <div className="flex items-center justify-end gap-3 pt-1">
                <Button
                  type="button"
                  variant="outline"
                  disabled={isPending}
                  onClick={() => setShowUnenrollModal(false)}
                  className="rounded-xl border-slate-200 text-slate-700 hover:bg-slate-100 font-semibold px-4 py-2.5 cursor-pointer"
                >
                  Keep Course
                </Button>

                <Button
                  type="button"
                  disabled={isPending}
                  onClick={handleConfirmUnenroll}
                  className="rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold px-5 py-2.5 flex items-center gap-2 shadow-sm shadow-red-600/20 cursor-pointer"
                >
                  {isPending ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Unenrolling...</span>
                    </>
                  ) : (
                    <>
                      <LogOut className="w-4 h-4" />
                      <span>Yes, Unenroll</span>
                    </>
                  )}
                </Button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  )
}

export default EnrollCourseListCard