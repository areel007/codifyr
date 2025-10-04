import { getSingleLesson } from "@/app/actions/lesson";
import { createClient } from "@/lib/supabase/server";
import Link from "next/link";

interface SingleLessonProps {
    params: {
        id: string;
    };
    searchParams: {
        color: string;
    };
}

export default async function SingleLesson({ params, searchParams }: SingleLessonProps) {

    const { id } = await params;

    const { color } = await searchParams

    const lesson = await getSingleLesson(id);

    if (!lesson) {
        return <div className="w-full h-full">
            <p>No lesson found.</p>
        </div>
    }

    const supabase = await createClient();

    const { data: user, error: userError } = await supabase.auth.getUser();
    if (userError) {
        console.log(userError);
    }

    const { data: profile, error: profileError } = await supabase.from("profiles").select("*").eq("id", user?.user?.id).single();
    if (profileError) {
        console.log(profileError);
    }

    const { data: assessments, error: assessmentError } = await supabase.from("assessments").select("*").eq("lesson_id", id).single();
    if (assessmentError) {
        console.log(assessmentError);
    }

    const { data: existingAttempt, error: attemptError } = await supabase.from("mcq_responses").select("*").eq("student_id", profile?.id);

    if (attemptError) {
        console.log(attemptError);
    }

    console.log(existingAttempt);



    return <div className="p-[20px] md:p-[40px]">
        <p className="text-lg md:text-xl font-semibold capitalize mb-[20px]" style={{ color }}>{lesson.title}</p>

        <div dangerouslySetInnerHTML={{ __html: lesson.content }} className="prose-ul:ml-[20px] prose-ul:list-disc prose-a:text-zinc-500 leading-[1.6]" />

        <div className="mt-[20px]">
            <p className="mb-[10px]">
                <strong>Assessment:</strong> <br />
                This tests the students ability to read, watch, listen and understand the lesson.
            </p>

            {profile.role === "student" ? <Link href={{ pathname: '/dashboard/assessments', query: { lessonId: id, title: lesson.title, assessmentId: assessments.id } }} className="bg-white text-black p-[10px_20px] rounded hover:bg-zinc-200 inline-block">{existingAttempt && existingAttempt?.length > 0 ? "Continue" : "Start"} Assessment</Link> : <Link href={`/dashboard/assessments/${id}`} className="bg-white text-black p-[10px_20px] rounded hover:bg-zinc-200 inline-block">Add Assessment</Link>}


        </div>
    </div>
}