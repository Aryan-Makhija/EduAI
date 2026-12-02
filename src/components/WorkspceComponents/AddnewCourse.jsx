"use client"

import React, { useState } from 'react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from '../ui/input'
import { Textarea } from '../ui/textarea'
import { Switch } from '../ui/switch'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Button } from '../ui/button'
import {
  Loader2,
  Sparkles,
  BookOpen,
  Video,
  Layers,
  GraduationCap,
  Tag
} from 'lucide-react'
import axios from 'axios'
import { v4 as uuidv4 } from 'uuid'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'
import { courseSchema } from '@/lib/validation/courseSchema'



const AddnewCourse = ({ children }) => {
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    includeVideo: false,
    noOfChapters: 5,
    level: "beginner",
    category: ""
  })

  const [errors, setErrors] = useState({});
  const [hasSubmitted, setHasSubmitted] = useState(false);

  const router = useRouter()


  //Old 
  // const onHandleInputChange = (field, value) => {
  //   setFormData((prev) => ({
  //     ...prev,
  //     [field]: value
  //   }))
  // }

  //NEw
  const onHandleInputChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value
    }));

    validateField(field, value);
  };
  //New 
  const validateField = (field, value) => {
    const fieldSchema = courseSchema.shape[field];

    const fieldValue =
      field === "noOfChapters" ? Number(value) : value;

    const result = fieldSchema.safeParse(fieldValue);

    setErrors((prev) => ({
      ...prev,
      [field]: result.success
        ? undefined
        : result.error.issues[0].message
    }));

    return result.success;
  };



  //New
  const validateForm = (data) => {
    const result = courseSchema.safeParse({
      ...data,
      noOfChapters: Number(data.noOfChapters)
    });

    if (!result.success) {
      const fieldErrors = {};

      result.error.issues.forEach((issue) => {
        const field = issue.path[0];

        if (field && !fieldErrors[field]) {
          fieldErrors[field] = issue.message;
        }
      });

      setErrors(fieldErrors);
      return false;
    }

    setErrors({});
    return true;
  };

  //Old
  // const isFormValid = formData.name.trim().length > 0 && Number(formData.noOfChapters) > 0


  //New
  const isFormValid = courseSchema.safeParse({
    ...formData,
    noOfChapters: Number(formData.noOfChapters)
  }).success;

  // OLD
  // const onGenerate = async () => {
  //   if (!isFormValid) return

  //   const courseId = uuidv4()
  //   setLoading(true)

  //   try {
  //     const response = await axios.post("/api/generate-course-layout", {
  //       ...formData,
  //       noOfChapters: Number(formData.noOfChapters),
  //       courseId: courseId
  //     })

  //     if (response.status === 200 || response.data?.courseId) {
  //       setOpen(false)
  //       router.push(`/workspace/edit-course/${response.data?.courseId || courseId}`)
  //     }
  //   } catch (err) {
  //     console.error("Error generating course layout:", err?.message || err)

  //     // Handle 400 Bad Request error from Axios inside catch block
  //     if (axios.isAxiosError(err) && err.response?.status === 400) {
  //       toast.error(err.response.data?.message || "Course Already Exists")

  //       setTimeout(() => {
  //         setOpen(false)
  //         router.push("/workspace/explore")
  //       }, 1500)
  //       return
  //     }

  //     toast.error("Failed to generate course layout. Please try again.")
  //   } finally {
  //     setLoading(false)
  //   }
  // }


  //  New 
  // const onGenerate = async () => {
  //   setHasSubmitted(true);

  //   const result = courseSchema.safeParse({
  //     ...formData,
  //     noOfChapters: Number(formData.noOfChapters)
  //   });

  //   if (!result.success) {
  //     validateForm(formData);
  //     return;
  //   }

  //   const validatedData = result.data;

  //   const courseId = uuidv4();
  //   setLoading(true);

  //   try {
  //     const response = await axios.post(
  //       "/api/generate-course-layout",
  //       {
  //         ...validatedData,
  //         courseId
  //       }
  //     );

  //     if (response.status === 200 || response.data?.courseId) {
  //       setOpen(false);

  //       router.push(
  //         `/workspace/edit-course/${response.data?.courseId || courseId}`
  //       );
  //     }
  //   } catch (err) {
  //     console.error(
  //       "Error generating course layout:",
  //       err?.message || err
  //     );

  //     if (
  //       axios.isAxiosError(err) &&
  //       err.response?.status === 400
  //     ) {
  //       toast.error(
  //         err.response.data?.message || "Course Already Exists"
  //       );

  //       setTimeout(() => {
  //         setOpen(false);
  //         router.push("/workspace/explore");
  //       }, 1500);

  //       return;
  //     }

  //     toast.error("Failed to generate course layout. Please try again.");
  //   } finally {
  //     setLoading(false);
  //   }
  // };


  const onGenerate = async () => {
    // Validate the complete form before submitting
    const result = courseSchema.safeParse({
      ...formData,
      noOfChapters: Number(formData.noOfChapters)
    });

    if (!result.success) {
      validateForm(formData);
      return;
    }

    // Clear previous errors
    setErrors({});

    const validatedData = result.data;
    const courseId = uuidv4();

    setLoading(true);

    try {
      const response = await axios.post(
        "/api/generate-course-layout",
        {
          ...validatedData,
          courseId
        }
      );

      if (response.status === 200 && response.data?.courseId) {
        setOpen(false);

        router.push(
          `/workspace/edit-course/${response.data.courseId}`
        );
      }

    } catch (err) {
      console.error(
        "Error generating course layout:",
        err?.message || err
      );

      const status = err?.response?.status;
      const errorData = err?.response?.data;

      // Duplicate course handling
      if (errorData?.code === "DUPLICATE_COURSE") {
        toast.error(
          errorData.message || "Course already exists"
        );

        setTimeout(() => {
          setOpen(false);
          router.push("/workspace/explore");
        }, 1500);

        return;
      }

      // Backend validation errors
      if (status === 400) {
        toast.error(
          errorData?.message || "Please check your course details"
        );

        if (errorData?.errors) {
          const backendErrors = {};

          errorData.errors.forEach((error) => {
            backendErrors[error.field] = error.message;
          });

          setErrors(backendErrors);
        }

        return;
      }

      toast.error(
        errorData?.message ||
        "Failed to generate course. Please try again."
      );

    } finally {
      setLoading(false);
    }
  };




  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>

      {/* Added responsive width (w-[92vw]), max-height, and overflow-y-auto for mobile */}
      <DialogContent className="w-[92vw] max-w-[540px] max-h-[90vh] overflow-y-auto p-4 sm:p-8 bg-white rounded-2xl sm:rounded-3xl border border-slate-200 shadow-xl">

        {/* Accent Glow Header Bar */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-amber-400 via-amber-500 to-orange-500" />

        <DialogHeader className="space-y-2 text-left pt-2 sm:pt-0">
          <div className="flex items-start sm:items-center gap-2.5">
            <div className="p-2 sm:p-2.5 bg-amber-400/15 rounded-xl sm:rounded-2xl border border-amber-400/20 text-amber-600 shrink-0">
              <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-amber-500" />
            </div>
            <div>
              <DialogTitle className="font-extrabold text-lg sm:text-2xl text-slate-900 tracking-tight">
                Create Course with AI
              </DialogTitle>
              <p className="text-slate-500 text-xs sm:text-sm mt-0.5">
                Define your topic and preferences to auto-generate a structured syllabus.
              </p>
            </div>
          </div>
        </DialogHeader>

        <DialogDescription asChild>
          <div className="flex flex-col gap-4 sm:gap-5 mt-2 sm:mt-4 text-slate-800">

            {/* COURSE NAME */}
            {/* <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5 text-amber-500" />
                <span>Course Title <span className="text-amber-500">*</span></span>
              </label>
              <Input
                value={formData.name}
                placeholder="e.g. Java Language or React js"
                onChange={(e) => onHandleInputChange("name", e.target.value)}
                className="rounded-xl border-slate-200 focus:border-amber-400 focus:ring-amber-400/20 h-10 sm:h-11 text-xs sm:text-sm font-medium"
              />
              {errors.name && (
                <p className="text-xs text-red-500 font-medium">
                  {errors.name}
                </p>
              )}
            </div> */}

            {/* New */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5 text-amber-500" />
                <span>
                  Course Title <span className="text-amber-500">*</span>
                </span>
              </label>

              <Input
                value={formData.name}
                maxLength={100}
                placeholder="e.g. Java Language or React js"
                onChange={(e) =>
                  onHandleInputChange("name", e.target.value)
                }
                className={`rounded-xl h-10 sm:h-11 text-xs sm:text-sm font-medium ${errors.name
                  ? "border-red-500 focus-visible:ring-red-400"
                  : "border-slate-200 focus:border-amber-400"
                  }`}
              />

              {errors.name && (
                <p className="text-xs text-red-500 font-medium">
                  {errors.name}
                </p>
              )}

              <div className="flex justify-end">
                <span className="text-[11px] text-slate-400">
                  {formData.name.length}/100 characters
                </span>
              </div>
            </div>

            {/* DESCRIPTION */}
            {/* <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-700">
                Course Description <span className="text-slate-400 font-normal">(Optional)</span>
              </label>
              <Textarea
                value={formData.description}
                rows={3}
                placeholder="Briefly explain what students will learn, key concepts, or specific goals..."
                onChange={(e) => onHandleInputChange("description", e.target.value)}
                className="rounded-xl border-slate-200 focus:border-amber-400 focus:ring-amber-400/20 text-xs sm:text-sm font-medium resize-none"
              />
              {errors.description && (
                <p className="text-xs text-red-500 font-medium">
                  {errors.description}
                </p>
              )}
            </div> */}

            {/* New */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-700">
                Course Description
                <span className="text-slate-400 font-normal">
                  {" "}(Optional)
                </span>
              </label>

              <Textarea
                value={formData.description}
                rows={3}
                maxLength={1000}
                placeholder="Briefly explain what students will learn, key concepts, or specific goals..."
                onChange={(e) =>
                  onHandleInputChange("description", e.target.value)
                }
                className={`rounded-xl text-xs sm:text-sm font-medium resize-none ${errors.description
                  ? "border-red-500 focus-visible:ring-red-400"
                  : "border-slate-200 focus:border-amber-400"
                  }`}
              />

              {errors.description && (
                <p className="text-xs text-red-500 font-medium">
                  {errors.description}
                </p>
              )}

              <div className="flex justify-end">
                <span className="text-[11px] text-slate-400">
                  {formData.description.length}/1000 characters
                </span>
              </div>
            </div>

            {/* GRID 2 COLUMNS: CHAPTERS & LEVEL */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">

              {/* NO OF CHAPTERS */}
              {/* <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-amber-500" />
                  <span>Chapters <span className="text-amber-500">*</span></span>
                </label>
                <Input
                  type="number"
                  min={1}
                  max={20}
                  value={formData.noOfChapters}
                  placeholder="Number of chapters"
                  onChange={(e) => onHandleInputChange("noOfChapters", e.target.value)}
                  className="rounded-xl border-slate-200 focus:border-amber-400 focus:ring-amber-400/20 h-10 sm:h-11 text-xs sm:text-sm font-medium"
                />
                {errors.noOfChapters && (
                  <p className="text-xs text-red-500 font-medium">
                    {errors.noOfChapters}
                  </p>
                )}
              </div> */}

              {/* New */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-amber-500" />
                  <span>
                    Chapters <span className="text-amber-500">*</span>
                  </span>
                </label>

                <Input
                  type="number"
                  min={1}
                  max={20}
                  step={1}
                  value={formData.noOfChapters}
                  placeholder="Number of chapters"
                  onChange={(e) =>
                    onHandleInputChange("noOfChapters", e.target.value)
                  }
                  className={`rounded-xl h-10 sm:h-11 text-xs sm:text-sm font-medium ${errors.noOfChapters
                    ? "border-red-500 focus-visible:ring-red-400"
                    : "border-slate-200 focus:border-amber-400"
                    }`}
                />

                {errors.noOfChapters && (
                  <p className="text-xs text-red-500 font-medium">
                    {errors.noOfChapters}
                  </p>
                )}

                <p className="text-[11px] text-slate-400">
                  Choose between 1 and 20 chapters.
                </p>
              </div>

              {/* DIFFICULTY LEVEL */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                  <GraduationCap className="w-3.5 h-3.5 text-amber-500" />
                  <span>Difficulty Level</span>
                </label>
                <Select
                  value={formData.level}
                  onValueChange={(value) =>
                    onHandleInputChange("level", value)
                  }
                >
                  <SelectTrigger className={`w-full rounded-xl h-10 sm:h-11 text-xs sm:text-sm font-medium ${errors.level
                    ? "border-red-500"
                    : "border-slate-200"
                    }`}>
                    <SelectValue placeholder="Select level" />
                  </SelectTrigger>

                  <SelectContent className="rounded-xl">
                    <SelectItem value="beginner">Beginner</SelectItem>
                    <SelectItem value="moderate">Intermediate / Moderate</SelectItem>
                    <SelectItem value="advanced">Advanced</SelectItem>
                  </SelectContent>
                </Select>

                {errors.level && (
                  <p className="text-xs text-red-500 font-medium">
                    {errors.level}
                  </p>
                )}
              </div>

            </div>

            {/* CATEGORY & VIDEO TOGGLE */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 items-center">

              {/* CATEGORY */}
              {/* <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                  <Tag className="w-3.5 h-3.5 text-amber-500" />
                  <span>Category</span>
                </label>
                <Input
                  value={formData.category}
                  placeholder="Web Dev, AI, Design..."
                  onChange={(e) => onHandleInputChange("category", e.target.value)}
                  className="rounded-xl border-slate-200 focus:border-amber-400 focus:ring-amber-400/20 h-10 sm:h-11 text-xs sm:text-sm font-medium"
                />
                {errors.category && (
                  <p className="text-xs text-red-500 font-medium">
                    {errors.category}
                  </p>
                )}
              </div> */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                  <Tag className="w-3.5 h-3.5 text-amber-500" />
                  <span>Category</span>
                </label>

                <Input
                  value={formData.category}
                  placeholder="Web Dev, AI, Design..."
                  onChange={(e) =>
                    onHandleInputChange("category", e.target.value)
                  }
                  className={`rounded-xl h-10 sm:h-11 text-xs sm:text-sm font-medium ${errors.category
                    ? "border-red-500 focus-visible:ring-red-400"
                    : "border-slate-200 focus:border-amber-400"
                    }`}
                />

                {errors.category && (
                  <p className="text-xs text-red-500 font-medium">
                    {errors.category}
                  </p>
                )}

                <div className="flex justify-end">
                  <span className="text-[11px] text-slate-400">
                    {formData.category.length}/50 characters
                  </span>
                </div>
              </div>

              {/* INCLUDE VIDEO TOGGLE */}
              <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 border border-slate-200/80 sm:mt-5">
                <div className="flex items-center gap-2">
                  <Video className="w-4 h-4 text-amber-500 shrink-0" />
                  <span className="text-xs font-bold text-slate-800">Include Video</span>
                </div>
                <Switch
                  checked={formData.includeVideo}
                  onCheckedChange={(checked) => onHandleInputChange("includeVideo", checked)}
                />
              </div>

            </div>

            {/* ACTION BUTTON */}
            <div className="pt-2">
              <Button
                onClick={onGenerate}
                disabled={loading || !isFormValid}
                className="w-full h-11 sm:h-12 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm sm:text-base flex items-center justify-center gap-2 shadow-md shadow-slate-900/10 transition-all hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50 disabled:hover:scale-100"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 sm:w-5 sm:h-5 animate-spin text-amber-400" />
                    <span>Generating Course Syllabus...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-amber-400 fill-current" />
                    <span>Generate Course Layout</span>
                  </>
                )}
              </Button>
            </div>

          </div>
        </DialogDescription>
      </DialogContent>
    </Dialog>
  )
}

export default AddnewCourse