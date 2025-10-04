// Remove "use client" to make this a Server Component
import { enrollInCourse, deleteCourse } from "@/app/actions/course";
import Link from "next/link";
import { redirect } from "next/navigation";

interface CourseCardProps {
    title: string;
    instructor: string;
    role?: string;
    description: string;
    courseId: string;
    studentId: string;
    isEnrolled: boolean;
}

export function CourseCard({
    title,
    instructor,
    role,
    description,
    courseId,
    studentId,
    isEnrolled
}: CourseCardProps) {

    const handleEnrollInCourse = async () => {
        "use server";

        const formData = new FormData();
        formData.append("courseId", courseId);
        formData.append("studentId", studentId);
        await enrollInCourse(formData);

        redirect(`/dashboard/courses`);
    }

    const handleDeleteCourse = async () => {
        "use server";

        const formData = new FormData();
        formData.append("courseId", courseId);
        await deleteCourse(formData);

        redirect(`/dashboard/courses`);
    }

    const handleEditCourse = async () => {
        "use server";
        redirect(`/dashboard/courses/${courseId}/update`);
    }


    return (
        <div className="p-[20px] border rounded-md">
            <h3 className="text-lg md:text-xl font-[600]">{title}</h3>
            <p>{description.substring(0, 70)}</p>

            <p className="text-zinc-600 capitalize">Course Creator: {instructor}</p>

            <div className="flex gap-4 items-center">
                {isEnrolled ? (
                    <div className="text-[14px]">Enrolled | <Link href={`/dashboard/courses/${courseId}`} className="hover:text-yellow-500">View</Link>
                    </div>
                ) : role === 'student' ? (
                    <button className="hover:text-green-500 text-[14px]" onClick={handleEnrollInCourse}>Enroll</button>
                ) : <Link href={`/dashboard/courses/${courseId}`} className="hover:text-yellow-500">View</Link>}
                {role === 'instructor' || role === 'admin' && (
                    <div className="flex gap-4 items-center">
                        <button onClick={handleEditCourse} className="hover:text-orange-700 text-[14px]">Edit</button>
                        <button onClick={handleDeleteCourse} className="hover:text-red-700 text-[14px]">Delete</button>
                    </div>
                )}

            </div>
        </div>
    );
}