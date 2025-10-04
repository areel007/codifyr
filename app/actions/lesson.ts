import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export async function createLesson(formData: FormData) {
  "use server";

  const courseId = formData.get("courseId") as string;

  const supabase = await createClient();

  const { error: lessonError } = await supabase.from("lessons").insert({
    title: formData.get("title") as string,
    content: formData.get("content") as string,
    course_id: formData.get("courseId") as string,
    lesson_order: formData.get("order") as string,
    duration_minutes: formData.get("duration") as string,
  });

  if (lessonError) {
    console.log("Error creating lesson:", lessonError);
    throw new Error(lessonError.message);
  }

  redirect(`/dashboard/courses/${courseId}`);
}

export async function getAllLessons() {
  const supabase = await createClient();

  const { data: lessons, error } = await supabase.from("lessons").select("*");

  if (error) {
    console.error("Error fetching lessons:", error);
    throw new Error("Failed to fetch lessons");
  }

  return lessons;
}

export async function getSingleLesson(id: string) {
  const supabase = await createClient();

  const { data: lesson, error } = await supabase
    .from("lessons")
    .select("*")
    .eq("id", id)
    .single();

  if (error) {
    console.error("Error fetching lesson:", error);
    throw new Error("Failed to fetch lesson");
  }

  return lesson;
}
