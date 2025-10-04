import { createLesson } from "@/app/actions/lesson";
import { LessonForm } from "@/components/lesson-form";

interface Params {
    searchParams: {
        courseId: string;
    }
}

export default async function NewLesson({ searchParams }: Params) {
    const { courseId: courseId } = await searchParams;

    console.log(courseId);


    return <div className="p-[20px] md:p-[40px]">
        <LessonForm courseId={courseId} action={createLesson} />
    </div>
}