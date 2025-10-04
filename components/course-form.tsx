"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

interface IProps {
    handleSubmit: (formData: FormData) => Promise<void>;
    stack: {
        id: string;
        name: string;
        description: string;
    }[];
}

export const CourseForm = ({ handleSubmit, stack }: IProps) => {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [status, setStatus] = useState("");
    const [stackId, setStackId] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const router = useRouter();

    const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault(); // Prevent default form submission

        if (isSubmitting) return;

        setIsSubmitting(true);
        setError(null);

        try {
            // Create FormData object with current state values
            const formData = new FormData();
            formData.append("title", title.trim());
            formData.append("description", description.trim());
            formData.append("status", status);
            formData.append("stack_id", stackId);

            await handleSubmit(formData);

            // Reset form on success
            setTitle("");
            setDescription("");
            setStatus("");
            setStackId("");

            // Note: Don't manually navigate here - let the server action handle redirect
            // The server action should use redirect() to navigate
        } catch (error) {
            console.error("Form submission error:", error);
            setError(error instanceof Error ? error.message : "Failed to create course. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="max-w-[400px]">
            {/* {error && (
                <div className="mb-4 p-3 text-sm text-red-700 bg-red-100 border border-red-300 rounded-md">
                    {error}
                </div>
            )} */}

            <form
                onSubmit={onSubmit}
                className="grid grid-cols-1 gap-[20px]"
            >
                <input
                    type="text"
                    name="title"
                    placeholder="Course Title"
                    onChange={(e) => setTitle(e.target.value)}
                    value={title}
                    disabled={isSubmitting}
                    required
                    className="p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100 disabled:cursor-not-allowed"
                />

                <textarea
                    name="description"
                    placeholder="Course Description"
                    onChange={(e) => setDescription(e.target.value)}
                    value={description}
                    disabled={isSubmitting}
                    required
                    rows={4}
                    className="p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100 disabled:cursor-not-allowed resize-vertical"
                />

                <select
                    name="status"
                    onChange={(e) => setStatus(e.target.value)}
                    value={status}
                    disabled={isSubmitting}
                    required
                    className="p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100 disabled:cursor-not-allowed"
                >
                    <option value="">Set status</option>
                    <option value="draft">Draft</option>
                    <option value="published">Published</option>
                </select>

                <select
                    name="stackId"
                    onChange={(e) => setStackId(e.target.value)}
                    value={stackId}
                    disabled={isSubmitting}
                    required
                    className="p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100 disabled:cursor-not-allowed"
                >
                    <option value="">Select stack</option>
                    {stack?.map((item) => (
                        <option key={item.id} value={item.id}>
                            {item.name}
                        </option>
                    ))}
                </select>

                <button
                    type="submit"
                    disabled={
                        isSubmitting || !title.trim() || !description.trim() || !status || !stackId
                    }
                    className="p-2 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
                >
                    {isSubmitting ? "Creating..." : "Create Course"}
                </button>
            </form>
        </div>
    );
};