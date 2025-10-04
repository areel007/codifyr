"use client";

import { useState } from "react";
import { createMCQ } from "@/app/actions/assessment";

interface MCQFormProps {
    assessmentId: string;
}

export const MCQForm = ({ assessmentId }: MCQFormProps) => {
    const [question, setQuestion] = useState("");
    const [optionA, setOptionA] = useState("");
    const [optionB, setOptionB] = useState("");
    const [optionC, setOptionC] = useState("");
    const [optionD, setOptionD] = useState("");
    const [optionE, setOptionE] = useState("");
    const [correctOption, setCorrectOption] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            const formData = new FormData();
            formData.append("question", question);
            formData.append("option_a", optionA);
            formData.append("option_b", optionB);
            formData.append("option_c", optionC);
            formData.append("option_d", optionD);
            formData.append("option_e", optionE);
            formData.append("correct_option", correctOption);
            formData.append("assessment_id", assessmentId);

            await createMCQ(formData);
        } catch (error) {
            console.error("Failed to create assessment:", error);
            // Handle error (show toast, etc.)
        } finally {
            setIsSubmitting(false);
            setQuestion("");
            setOptionA("");
            setOptionB("");
            setOptionC("");
            setOptionD("");
            setOptionE("");
            setCorrectOption("");
        }
    };

    return (
        <form onSubmit={handleSubmit} className="mt-[20px] md:mt-[40px] max-w-[500px]">
            <textarea
                placeholder="Question"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                className="w-full p-[10px] border border-zinc-300 rounded mb-[10px]"
                rows={4}
                disabled={isSubmitting}
            ></textarea>

            <input
                type="text"
                placeholder="Option A"
                value={optionA}
                onChange={(e) => setOptionA(e.target.value)}
                className="w-full p-[10px] border border-zinc-300 rounded mb-[10px]"
                required
                disabled={isSubmitting}
            />

            <input
                type="text"
                placeholder="Option B"
                value={optionB}
                onChange={(e) => setOptionB(e.target.value)}
                className="w-full p-[10px] border border-zinc-300 rounded mb-[10px]"
                required
                disabled={isSubmitting}
            />

            <input
                type="text"
                placeholder="Option C"
                value={optionC}
                onChange={(e) => setOptionC(e.target.value)}
                className="w-full p-[10px] border border-zinc-300 rounded mb-[10px]"
                required
                disabled={isSubmitting}
            />

            <input
                type="text"
                placeholder="Option D"
                value={optionD}
                onChange={(e) => setOptionD(e.target.value)}
                className="w-full p-[10px] border border-zinc-300 rounded mb-[10px]"
                required
                disabled={isSubmitting}
            />

            <input
                type="text"
                placeholder="Option E"
                value={optionE}
                onChange={(e) => setOptionE(e.target.value)}
                className="w-full p-[10px] border border-zinc-300 rounded mb-[10px]"
                required
                disabled={isSubmitting}
            />

            <input
                type="text"
                placeholder="Correct Option (A, B, C, D, or E)"
                value={correctOption}
                onChange={(e) => setCorrectOption(e.target.value)}
                className="w-full p-[10px] border border-zinc-300 rounded mb-[10px]"
                required
                disabled={isSubmitting}
            />

            <button
                type="submit"
                className="bg-black text-white p-[10px_20px] rounded hover:bg-zinc-800 disabled:opacity-50"
                disabled={isSubmitting}
            >
                {isSubmitting ? "Creating..." : "Create MCQ"}
            </button>
        </form>
    );
};