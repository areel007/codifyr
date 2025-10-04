// app/dashboard/courses/[id]/page.tsx
import { EnrollButton } from "@/components/ui/enroll-button";
import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";

type SingleCourseProps = {
    params: {
        id: string;
    };
};

export default async function SingleCourse({ params }: SingleCourseProps) {
    const { id: courseId } = await params; // Fix: await params first
    const supabase = await createClient();

    const { data: course, error: courseError } = await supabase
        .from("courses")
        .select("*")
        .eq("id", courseId) // Use the awaited courseId
        .single();

    if (courseError || !course) {
        notFound();
    }

    const { data: user, error: userError } = await supabase.auth.getUser();
    if (userError || !user) {
        notFound();
    }

    const isEnrolled = await supabase
        .from("enrollments")
        .select("*")
        .eq("course_id", courseId)
        .eq("student_id", user.user.id)
        .single();

    const { data: userProfile, error: userProfileError } = await supabase.from("profiles").select("*").eq("id", user.user.id).single();

    return (
        <div className="w-full h-full">
            <h1 className="text-2xl font-bold mb-4 capitalize">{course.title}</h1>
            <div className="space-y-4">
                {/* <p><strong>Created:</strong> {new Date(course.created_at).toLocaleDateString()}</p> */}

                {course.description && (
                    <div className="mt-6">
                        <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                            <p className="whitespace-pre-wrap">{course.description}</p>
                        </div>
                    </div>
                )}

                {/* Action buttons */}
                <div className="flex gap-4 mt-6">
                    {userProfile.role !== "student" && (<Link href={{ pathname: '/dashboard/lessons/new', query: { courseId } }} className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors">
                        Add Lesson
                    </Link>)}
                    <Link href={{ pathname: '/dashboard/lessons', query: { id: courseId, title: course.title } }} className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors">
                        View Lessons
                    </Link>
                </div>
            </div>
        </div>
    );
}