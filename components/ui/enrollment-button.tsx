"use client";

import { createClient } from "@/lib/supabase/server";

interface IProps {
    courseId: string;
    studentId: string;
}


export const EnrollmentButton = async ({ courseId, studentId }: IProps) => {

    const supabase = await createClient();
    const handleEnrollments = async () => {
        await supabase.from("enrollments").insert([{ course_id: courseId, student_id: studentId }]);
    }

    return <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors" onClick={handleEnrollments}>
        Enroll
    </button>
};