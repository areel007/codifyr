import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";

export async function enrollInCourse(formData: FormData) {
  const courseId = formData.get("courseId") as string;
  const studentId = formData.get("studentId") as string;

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("enrollments")
    .insert([{ course_id: courseId, student_id: studentId }])
    .select()
    .single();

  if (error) {
    console.error("Error enrolling student:", error.message);
    return { success: false, message: error.message };
  }

  redirect("/dashboard/courses");
}

export async function deleteCourse(formData: FormData) {
  const courseId = formData.get("courseId") as string;

  const supabase = await createClient();
  const { error } = await supabase.from("courses").delete().eq("id", courseId);

  if (error) {
    console.error("Error deleting course:", error.message);
    return { success: false, message: error.message };
  }

  redirect("/dashboard/courses");
}

export async function editCourse(formData: FormData) {
  "use server";

  const supabase = await createClient();

  // Get current user
  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user) {
    throw new Error("User not authenticated");
  }

  // Extract form data
  const courseId = formData.get("courseId") as string;
  const title = formData.get("title") as string;
  const description = formData.get("description") as string;
  const status = formData.get("status") as string;

  if (!courseId || !title || !description) {
    throw new Error("Missing required fields");
  }

  // Verify user still owns this course (security check)
  const { data: existingCourse, error: fetchError } = await supabase
    .from("courses")
    .select("instructor_id")
    .eq("id", courseId)
    .single();

  if (fetchError || !existingCourse) {
    throw new Error("Course not found");
  }

  if (existingCourse.instructor_id !== user.id) {
    throw new Error("Unauthorized to update this course");
  }

  // Update the course
  const { error } = await supabase
    .from("courses")
    .update({
      title: title.trim(),
      description: description.trim(),
      status: status || "draft",
      updated_at: new Date().toISOString(),
    })
    .eq("id", courseId)
    .eq("instructor_id", user.id) // Extra security check
    .select()
    .single();

  if (error) {
    console.error("Error updating course:", error);
    throw new Error("Failed to update course");
  }

  // Revalidate the courses page to show updated data
  revalidatePath("/dashboard/courses");
  revalidatePath(`/dashboard/courses/${courseId}`);

  // Redirect to courses list after successful update
  // redirect("/dashboard/courses");
}

export async function addCourse(formData: FormData) {
  "use server";

  const supabase = await createClient();

  // Get current user
  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user) {
    throw new Error("User not authenticated");
  }

  const { error } = await supabase.from("courses").insert({
    title: formData.get("title") as string,
    description: formData.get("description") as string,
    status: formData.get("status") as string,
    instructor_id: user.id,
    stack_id: formData.get("stack_id") as string,
  });

  if (error) {
    console.error("Error adding course:", error);
    throw new Error("Failed to add course");
  }

  // Revalidate the courses page to show updated data
  revalidatePath("/dashboard/courses");

  redirect("/dashboard/courses");
}
