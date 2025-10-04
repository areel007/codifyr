import { editCourse } from "@/app/actions/course";
import { UpdateCourseForm } from "@/components/update-course-form";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { notFound } from "next/navigation";

type UpdateCourseProps = {
    params: Promise<{
        id: string;
    }>;
};

export default async function UpdateCourse({ params }: UpdateCourseProps) {
    const { id: courseId } = await params;
    const supabase = await createClient();

    // Get current user
    const { data: { user }, error: userError } = await supabase.auth.getUser();

    if (userError || !user) {
        redirect("/login");
    }

    // Fetch the course data to update
    const { data: course, error } = await supabase
        .from("courses")
        .select("*")
        .eq("id", courseId)
        .single();

    if (error || !course) {
        console.error("Error fetching course:", error);
        notFound();
    }

    // Verify the user owns this course (security check)
    if (course.instructor_id !== user.id) {
        console.error("User does not own this course");
        notFound();
    }

    return (
        <div className="w-full h-full p-6">
            <div className="">
                <h1 className="text-2xl font-bold mb-6">Update Course</h1>
                <UpdateCourseForm
                    action={editCourse}
                    initialData={{
                        courseId,
                        title: course.title,
                        description: course.description,
                        status: course.status
                    }}
                />
            </div>
        </div>
    );
}