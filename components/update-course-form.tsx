"use client";

import { redirect } from "next/navigation";
import { useState } from "react";

interface UpdateCourseFormProps {
    action: (formData: FormData) => Promise<void>;
    initialData: {
        courseId: string;
        title: string;
        description: string;
        status: string;
    };
}

export function UpdateCourseForm({ action, initialData }: UpdateCourseFormProps) {
    const [isPending, setIsPending] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async (formData: FormData) => {

        setIsPending(true);
        setError(null);

        try {
            await action(formData);
            window.location.replace("/dashboard/courses");

        } catch (err) {
            setError(err instanceof Error ? err.message : "An error occurred");
            setIsPending(false);
        }
    };

    return (
        <form action={handleSubmit} className="space-y-6 max-w-2xl">
            {/* Hidden field for course ID */}
            <input type="hidden" name="courseId" value={initialData.courseId} />

            {/* Title field */}
            <div className="space-y-2">
                <label htmlFor="title" className="block text-sm font-medium text-gray-700">
                    Course Title
                </label>
                <input
                    type="text"
                    id="title"
                    name="title"
                    required
                    defaultValue={initialData.title}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Enter course title"
                    disabled={isPending}
                />
            </div>

            {/* Description field */}
            <div className="space-y-2">
                <label htmlFor="description" className="block text-sm font-medium text-gray-700">
                    Course Description
                </label>
                <textarea
                    id="description"
                    name="description"
                    required
                    rows={4}
                    defaultValue={initialData.description}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Enter course description"
                    disabled={isPending}
                />
            </div>

            {/* Status field */}
            <div className="space-y-2">
                <label htmlFor="status" className="block text-sm font-medium text-gray-700">
                    Course Status
                </label>
                <select
                    id="status"
                    name="status"
                    defaultValue={initialData.status}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    disabled={isPending}
                >
                    <option value="draft">Draft</option>
                    <option value="published">Published</option>
                    <option value="archived">Archived</option>
                </select>
            </div>

            {/* Error message */}
            {error && (
                <div className="p-3 text-sm text-red-700 bg-red-100 border border-red-300 rounded-md">
                    {error}
                </div>
            )}

            {/* Submit button */}
            <div className="flex gap-4">
                <button
                    type="submit"
                    disabled={isPending}
                    className="px-4 py-2 text-white bg-blue-600 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {isPending ? "Updating..." : "Update Course"}
                </button>

                <a
                    href="/dashboard/courses"
                    className="px-4 py-2 text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
                >
                    Cancel
                </a>
            </div>
        </form>
    );
}