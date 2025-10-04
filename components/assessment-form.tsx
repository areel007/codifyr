"use client";

import { useState } from "react";
import { createAssessment } from "@/app/actions/assessment";

interface AssessmentFormProps {
    lessonId: string;
}

export const AssessmentForm = ({ lessonId }: AssessmentFormProps) => {
    const [title, setTitle] = useState("");
    const [instructions, setInstructions] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            const formData = new FormData();
            formData.append("title", title);
            formData.append("instructions", instructions);
            formData.append("lesson_id", lessonId);

            await createAssessment(formData);
        } catch (error) {
            console.error("Failed to create assessment:", error);
            // Handle error (show toast, etc.)
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="mt-[20px] md:mt-[40px] max-w-[500px]">
            <input
                type="text"
                placeholder="Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full p-[10px] border border-zinc-300 rounded mb-[10px]"
                required
                disabled={isSubmitting}
            />
            <textarea
                placeholder="Instructions"
                value={instructions}
                onChange={(e) => setInstructions(e.target.value)}
                className="w-full p-[10px] border border-zinc-300 rounded mb-[10px]"
                rows={4}
                disabled={isSubmitting}
            />
            <button
                type="submit"
                className="bg-black text-white p-[10px_20px] rounded hover:bg-zinc-800 disabled:opacity-50"
                disabled={isSubmitting}
            >
                {isSubmitting ? "Creating..." : "Create Assessment"}
            </button>
        </form>
    );
};