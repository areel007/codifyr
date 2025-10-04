import { getAllLessons } from "@/app/actions/lesson"
import { LessonCard } from "@/components/ui/lesson-card";

interface SearchParams {
    id?: string;
    title?: string;
}

export default async function Lessons({
    searchParams
}: {
    searchParams: SearchParams
}) {

    const lessons = await getAllLessons();

    const { id, title } = await searchParams

    const courseLessons = lessons.filter((lesson) => lesson.course_id === id);

    if (courseLessons.length === 0) {
        return <div className="w-full h-full">
            <p>No lessons found.</p>
        </div>
    }


    return <div className="w-full h-full p-[20px] md:p-[40px]">
        <h1 className="text-lg md:text-xl font-semibold mb-[20px] md:mb-[40px]">Lessons for {title}</h1>

        <div className="grid grid-cols-4 gap-[20px]">
            {courseLessons.map((lesson, index) => {
                return <LessonCard key={index} title={lesson.title} time={lesson.duration_minutes} href={`/dashboard/lessons/${lesson.id}`} />
            })}
        </div>
    </div>
}