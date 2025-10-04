import { getAllMCQs, selectOption, getStudentResponses } from "@/app/actions/assessment";
import { createClient } from "@/lib/supabase/server";

interface AssessmentsProps {
    searchParams: Promise<{
        lessonId: string;
        title: string;
        assessmentId?: string;
    }>
}

export default async function Assessments({ searchParams }: AssessmentsProps) {
    const { lessonId, title, assessmentId } = await searchParams;

    const supabase = await createClient();

    const { data: user, error: userError } = await supabase.auth.getUser();

    if (userError) {
        console.log(userError);
    }

    // Get the MCQs data
    const mcqs = await getAllMCQs(assessmentId as string);

    // Get student's existing responses to determine current question
    const studentResponses = await getStudentResponses(assessmentId as string, user.user?.id || "default-user");

    // Find the current question index based on answered questions
    const answeredQuestionIds = studentResponses.map(response => response.question_id);
    const currentQuestionIndex = mcqs.findIndex(mcq => !answeredQuestionIds.includes(mcq.id));

    // If all questions are answered, show completion message
    const isCompleted = currentQuestionIndex === -1;
    const currentQuestion = isCompleted ? null : mcqs[currentQuestionIndex];
    const progress = mcqs.length > 0 ? (answeredQuestionIds.length / mcqs.length) * 100 : 0;

    // Get questions correctly answered
    const correctAnswers = studentResponses.filter(response => response.is_correct).length;

    const handleSelectOption = async (formData: FormData) => {
        "use server";
        await selectOption(formData);
    }

    if (isCompleted) {
        return (
            <div className="p-[20px] md:p-[40px]">
                <p className="text-2xl font-bold mb-4">Assessment: {title}</p>
                <div className="text-center p-8 border border-zinc-200 rounded bg-zinc-200/[0.2]">
                    <h2 className="text-xl text-zinc-200">Assessment Completed!</h2>
                    {correctAnswers / mcqs.length > 0.5 ? (<p className="text-green-500">Congratulations! You passed the assessment. <br />{'Score: ' + (correctAnswers / mcqs.length * 100).toFixed(0) + '%'}</p>) : (<p className="text-red-500">Unfortunately, you did not pass the assessment.</p>)}

                </div>
            </div>
        );
    }

    return (
        <div className="p-[20px] md:p-[40px]">
            <p className="text-2xl font-bold mb-4">Assessment: {title}</p>

            {/* Progress Bar */}
            <div className="mb-6">
                <div className="flex justify-between text-sm text-gray-600 mb-2">
                    <span>Question {answeredQuestionIds.length + 1} of {mcqs.length}</span>
                    <span>{Math.round(progress)}% Complete</span>
                </div>
                <div className="w-full bg-gray-300 rounded-full h-2">
                    <div
                        className="bg-zinc-700 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${progress}%` }}
                    ></div>
                </div>
            </div>

            {/* Current Question */}
            {currentQuestion && (
                <div className="mb-[20px] p-[20px] border border-zinc-300/[0.2] rounded shadow-sm">
                    <p className="font-bold text-lg mb-4">Q: {currentQuestion.question}</p>
                    <ul className="space-y-2">
                        {[
                            { label: 'A', value: currentQuestion.option_a },
                            { label: 'B', value: currentQuestion.option_b },
                            { label: 'C', value: currentQuestion.option_c },
                            { label: 'D', value: currentQuestion.option_d },
                            { label: 'E', value: currentQuestion.option_e }
                        ].map((option) => (
                            <li key={option.label}>
                                <form action={handleSelectOption} className="inline w-full">
                                    <input type="hidden" name="question_id" value={currentQuestion.id} />
                                    <input type="hidden" name="assessment_id" value={assessmentId} />
                                    <input type="hidden" name="student_id" value={user.user?.id || "default-user"} />
                                    <input type="hidden" name="selected_option" value={option.label} />
                                    <input type="hidden" name="is_correct" value={option.label === currentQuestion.correct_option ? "true" : "false"} />

                                    <button
                                        type="submit"
                                        className="w-full text-left p-3 border border-zinc-300/[0.2] rounded hover:bg-zinc-300/[0.2] hover:border-zinc-300 transition-colors duration-200"
                                    >
                                        <span className="font-semibold text-zinc-500 mr-2">{option.label}:</span>
                                        <span>{option.value}</span>
                                    </button>
                                </form>
                            </li>
                        ))}
                    </ul>
                </div>
            )}

            {/* Questions Summary (Optional - shows answered questions) */}
            {answeredQuestionIds.length > 0 && (
                <div className="mt-8 p-4 bg-zinc-300/[0.2] rounded">
                    <h3 className="font-semibold text-zinc-200 mb-2">Answered Questions:</h3>
                    <div className="flex flex-wrap gap-2">
                        {mcqs.slice(0, answeredQuestionIds.length).map((mcq, index) => (
                            <span
                                key={mcq.id}
                                className="px-2 py-1 bg-green-100 text-green-800 rounded text-sm"
                            >
                                Q{index + 1} ✓
                            </span>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}