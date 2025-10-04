import { AssessmentForm } from "@/components/assessment-form";
import { MCQForm } from "@/components/mcq-form";
import { createClient } from "@/lib/supabase/server";

interface NewAssessmentProps {
    params: Promise<{
        id: string;
    }>;
}

export default async function NewAssessment({ params }: NewAssessmentProps) {
    const { id } = await params;

    const supabase = await createClient();


    const { data: assessments, error: assessmentError } = await supabase.from("assessments").select("*");

    if (assessmentError) {
        console.log(assessmentError);
    }

    console.log(id);


    return (
        <div className="p-[20px] md:p-[40px]">
            <p>New Assessment</p>
            {assessments?.length === 0 ? <AssessmentForm lessonId={id} /> : <div>
                <MCQForm assessmentId={id} />
            </div>}
        </div>
    );
}