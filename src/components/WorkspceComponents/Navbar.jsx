
// "use client"

// import { UserButton } from "@clerk/nextjs"
// import { motion, AnimatePresence } from "framer-motion"
// import { GraduationCap, Menu, Sparkles, BookOpen, Compass, X } from "lucide-react"
// import Link from "next/link"
// import { useState } from "react"
// import AddnewCourse from "./AddnewCourse"



// const WorkspaceNavbar = () => {
//   const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

//   const navItems = [
//     { label: 'My Learning', icon: BookOpen, href: '/workspace/my-learning' },
//     { label: 'My Courses', icon: Compass, href: '/workspace/explore' },
//     { label: 'Explore All Courses', icon: Compass, href: '/workspace/AllCourses' },
//   ]

//   return (
//     <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-200/80">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex items-center justify-between h-16 sm:h-20 gap-4">

//           {/* Brand Logo */}
//           <Link href="/workspace" className="flex items-center gap-2.5 group">
//             <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-amber-500 via-amber-600 to-amber-700 flex items-center justify-center text-white shadow-md shadow-amber-500/20 group-hover:scale-105 transition-transform">
//               <GraduationCap className="w-6 h-6" />
//             </div>
//             <div className="flex flex-col">
//               <span className="text-xl font-black tracking-tight text-slate-900 leading-none">
//                 Edu<span className="text-amber-600">AI</span>
//               </span>
//               <span className="text-[10px] font-bold text-amber-700/80 tracking-wider uppercase mt-0.5">
//                 Workspace
//               </span>
//             </div>
//           </Link>

//           {/* Dedicated Page Links Navigation */}
//           <nav className="hidden md:flex items-center gap-1 bg-slate-100/90 p-1.5 rounded-2xl border border-slate-200/80">
//             {navItems.map((item) => {
//               const Icon = item.icon
//               return (
//                 <Link
//                   key={item.label}
//                   href={item.href}
//                   className="flex items-center gap-2 px-5 py-2 rounded-xl text-xs sm:text-sm font-bold text-slate-600 hover:text-slate-900 hover:bg-white transition-all duration-200 shadow-none hover:shadow-sm"
//                 >
//                   <Icon className="w-4 h-4 text-amber-600" />
//                   {item.label}
//                 </Link>
//               )
//             })}
//           </nav>

//           {/* Action Trigger & Clerk User Button */}
//           <div className="hidden sm:flex items-center gap-4">
//             <AddnewCourse>

//               <button className="relative group overflow-hidden rounded-2xl bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 hover:from-amber-600 hover:to-amber-800 text-white font-bold text-xs sm:text-sm px-5 py-3 shadow-md shadow-amber-500/20 transition-all hover:scale-[1.02] active:scale-[0.98]">
//                 <span className="flex items-center gap-2">
//                   <Sparkles className="w-4 h-4 text-amber-200 animate-pulse" />
//                   <span>Generate Course</span>
//                 </span>
//               </button>

//             </AddnewCourse>

//             {/* Clerk User Profile Icon */}
//             <div className="flex items-center justify-center pl-1 border-l border-slate-200">
//               <UserButton afterSignOutUrl="/" />
//             </div>
//           </div>

//           {/* Mobile Menu Toggle */}
//           <div className="flex items-center gap-3 sm:hidden">
//             <UserButton afterSignOutUrl="/" />
//             <button
//               onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
//               className="p-2.5 rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200"
//             >
//               {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
//             </button>
//           </div>

//         </div>
//       </div>

//       {/* Mobile Drawer */}
//       <AnimatePresence>
//         {mobileMenuOpen && (
//           <motion.div
//             initial={{ opacity: 0, height: 0 }}
//             animate={{ opacity: 1, height: 'auto' }}
//             exit={{ opacity: 0, height: 0 }}
//             className="sm:hidden border-t border-slate-200 bg-white px-4 pt-3 pb-6 space-y-3"
//           >
//             <div className="grid grid-cols-2 gap-2">
//               {navItems.map((item) => {
//                 const Icon = item.icon
//                 return (
//                   <Link
//                     key={item.label}
//                     href={item.href}
//                     onClick={() => setMobileMenuOpen(false)}
//                     className="flex items-center justify-center gap-2 py-3 px-3 rounded-xl text-xs font-bold bg-slate-50 text-slate-700 border border-slate-200"
//                   >
//                     <Icon className="w-4 h-4 text-amber-600" />
//                     {item.label}
//                   </Link>
//                 )
//               })}
//             </div>

//             <AddnewCourse>
//               <button className="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-700 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-md">
//                 <Sparkles className="w-4 h-4 text-amber-200" />
//                 <span>Generate New AI Course</span>
//               </button>
//             </AddnewCourse>

//           </motion.div>
//         )}
//       </AnimatePresence>
//     </header>
//   )
// }


// export default WorkspaceNavbar


"use client"

import { UserButton } from "@clerk/nextjs"
import { motion, AnimatePresence } from "framer-motion"
import {
  GraduationCap,
  Menu,
  Sparkles,
  BookOpen,
  Compass,
  Layers,
  X,
} from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"
import AddnewCourse from "./AddnewCourse"

const WorkspaceNavbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const pathname = usePathname()

  const navItems = [
    { label: "My Learning", icon: BookOpen, href: "/workspace/my-learning" },
    { label: "My Courses", icon: Layers, href: "/workspace/explore" },
    { label: "Explore", icon: Compass, href: "/workspace/AllCourses" },
  ]

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-[72px]">

          {/* Left: Brand Logo (flex-1 keeps center nav truly centered) */}
          <div className="flex-1 flex items-center justify-start">
            <Link href="/workspace" className="flex items-center gap-3 group">
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-tr from-amber-500 via-amber-600 to-amber-700 flex items-center justify-center text-white shadow-sm shadow-amber-500/25 group-hover:scale-105 transition-transform">
                <GraduationCap className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>
              <div className="flex flex-col">
                <span className="text-lg sm:text-xl font-black tracking-tight text-slate-900 leading-none">
                  Edu<span className="text-amber-600">AI</span>
                </span>
                <span className="text-[10px] font-semibold text-amber-700 tracking-widest uppercase mt-0.5">
                  Workspace
                </span>
              </div>
            </Link>
          </div>

          {/* Center: Segmented Navigation Pill */}
          <nav
            aria-label="Main Navigation"
            className="hidden md:flex items-center gap-1 bg-slate-100/80 p-1 rounded-full border border-slate-200/70 shadow-inner"
          >
            {navItems.map((item) => {
              const Icon = item.icon
              const isActive =
                pathname === item.href || pathname?.startsWith(`${item.href}/`)

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors duration-200 ${isActive
                      ? "text-slate-900"
                      : "text-slate-600 hover:text-slate-900"
                    }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavPill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 bg-white rounded-full shadow-sm border border-slate-200/60"
                    />
                  )}
                  <Icon
                    className={`relative z-10 w-4 h-4 transition-colors ${isActive ? "text-amber-600" : "text-slate-400"
                      }`}
                  />
                  <span className="relative z-10">{item.label}</span>
                </Link>
              )
            })}
          </nav>

          {/* Right: Action Trigger & Clerk User Button (flex-1 balances left side) */}
          <div className="flex-1 hidden md:flex items-center justify-end gap-3.5">
            <AddnewCourse>
              <button className="group inline-flex items-center gap-2 rounded-full bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm px-4 py-2.5 shadow-sm transition-all hover:shadow-md active:scale-[0.98] whitespace-nowrap">
                <Sparkles className="w-4 h-4 text-amber-400 group-hover:rotate-12 transition-transform" />
                <span>Generate Course</span>
              </button>
            </AddnewCourse>

            <div className="h-6 w-px bg-slate-200" />

            <UserButton
              afterSignOutUrl="/"
              appearance={{
                elements: {
                  avatarBox: "w-9 h-9 ring-2 ring-slate-100",
                },
              }}
            />
          </div>

          {/* Mobile Menu Toggle (matches md:hidden on desktop nav) */}
          <div className="flex items-center gap-3 md:hidden">
            <UserButton afterSignOutUrl="/" />
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle Menu"
              className="p-2 rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden overflow-hidden border-t border-slate-200/80 bg-white/95 backdrop-blur-lg"
          >
            <div className="px-4 pt-3 pb-5 space-y-3">
              <div className="flex flex-col gap-1">
                {navItems.map((item) => {
                  const Icon = item.icon
                  const isActive =
                    pathname === item.href ||
                    pathname?.startsWith(`${item.href}/`)

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex items-center gap-3 py-2.5 px-3.5 rounded-xl text-sm font-semibold transition-colors ${isActive
                          ? "bg-amber-50 text-amber-900 border border-amber-200/60"
                          : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                        }`}
                    >
                      <Icon
                        className={`w-4 h-4 ${isActive ? "text-amber-600" : "text-slate-400"
                          }`}
                      />
                      {item.label}
                    </Link>
                  )
                })}
              </div>

              <div className="pt-2 border-t border-slate-100">
                <AddnewCourse>
                  <button
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-sm"
                  >
                    <Sparkles className="w-4 h-4 text-amber-400" />
                    <span>Generate New AI Course</span>
                  </button>
                </AddnewCourse>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

export default WorkspaceNavbar