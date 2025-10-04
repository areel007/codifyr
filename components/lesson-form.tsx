"use client";

import { useState } from "react";
import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import Underline from '@tiptap/extension-underline' // Add this import
import { Bold, Italic, Underline as UnderlineIcon, Strikethrough, List, ListOrdered, Quote, Code, Undo, Redo } from 'lucide-react'

interface LessonFormProps {
    courseId: string;
    action: (formData: FormData) => Promise<void>
}

export const LessonForm = ({ courseId, action }: LessonFormProps) => {
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [order, setOrder] = useState<number>(0);
    const [duration, setDuration] = useState("");

    const [isPending, setIsPending] = useState(false);

    const handleSubmit = async (formData: FormData) => {

        formData.append("courseId", courseId);
        formData.append("order", order.toString());
        formData.append("duration", (parseInt(duration) || 0).toString());
        formData.append("content", content);
        formData.append("title", title);

        setIsPending(true);

        try {
            await action(formData);
            window.location.replace("/dashboard/courses");

        } catch (err) {
            setIsPending(false);
        }
    };

    return <form action={handleSubmit} className="space-y-6 max-w-2xl">
        {/* Hidden field for course ID */}
        <input type="hidden" name="courseId" value={courseId} />

        {/* Title field */}
        <div className="space-y-2">
            <label htmlFor="title" className="block text-sm font-medium text-gray-700">
                Lesson Title
            </label>
            <input
                type="text"
                id="title"
                name="title"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter lesson title"
                disabled={isPending}
            />
        </div>

        {/* Order field */}
        <div className="space-y-2">
            <label htmlFor="order" className="block text-sm font-medium text-gray-700">
                Lesson Order
            </label>
            <input
                type="number"
                id="order"
                name="order"
                required
                value={order}
                onChange={(e) => setOrder(Number(e.target.value) || 0)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter lesson order (e.g., 1, 2, 3)"
                disabled={isPending}
            />
        </div>

        {/* Duration field */}
        <div className="space-y-2">
            <label htmlFor="duration" className="block text-sm font-medium text-gray-700">
                Lesson Duration (minutes)
            </label>
            <input
                type="number"
                id="duration"
                name="duration"
                required
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter duration in minutes"
                disabled={isPending}
            />
        </div>

        {/* Content field */}
        <div className="space-y-2">
            <label htmlFor="content" className="block text-sm font-medium text-gray-700">
                Lesson Content
            </label>
            <RichTextEditor content={content} onChange={setContent} disabled={isPending} />
        </div>

        {/* Submit button */}
        <div className="flex gap-4">
            <button
                type="submit"
                disabled={isPending}
                className="px-4 py-2 text-white bg-blue-600 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
                {isPending ? "Creating..." : "Create Lesson"}
            </button>

            <a
                href="/dashboard/courses"
                className="px-4 py-2 text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
            >
                Cancel
            </a>
        </div>
    </form>
}

interface RichTextEditorProps {
    content: string;
    onChange: (content: string) => void;
    disabled?: boolean;
}

const RichTextEditor = ({ content, onChange, disabled }: RichTextEditorProps) => {
    const editor = useEditor({
        extensions: [
            StarterKit,
            Underline, // Add the underline extension
        ],
        content: content,
        immediatelyRender: false,
        onUpdate: ({ editor }) => {
            onChange(editor.getHTML());
        },
        editable: !disabled,
    });

    if (!editor) {
        return null;
    }

    return (
        <div className="border border-gray-300 rounded-md overflow-hidden">
            {/* Toolbar */}
            <div className="flex flex-wrap gap-1 p-2 border-b border-gray-300">
                <button
                    type="button"
                    onClick={() => editor.chain().focus().toggleBold().run()}
                    disabled={disabled}
                    className={`p-2 rounded hover:bg-gray-100 disabled:opacity-50 ${editor.isActive('bold') ? 'bg-blue-100 text-blue-600' : 'text-gray-700'
                        }`}
                >
                    <Bold size={16} />
                </button>

                <button
                    type="button"
                    onClick={() => editor.chain().focus().toggleUnderline().run()}
                    disabled={disabled}
                    className={`p-2 rounded hover:bg-gray-100 disabled:opacity-50 ${editor.isActive('underline') ? 'bg-blue-100 text-blue-600' : 'text-gray-700'
                        }`}
                >
                    <UnderlineIcon size={16} />
                </button>

                <button
                    type="button"
                    onClick={() => editor.chain().focus().toggleItalic().run()}
                    disabled={disabled}
                    className={`p-2 rounded hover:bg-gray-100 disabled:opacity-50 ${editor.isActive('italic') ? 'bg-blue-100 text-blue-600' : 'text-gray-700'
                        }`}
                >
                    <Italic size={16} />
                </button>

                <button
                    type="button"
                    onClick={() => editor.chain().focus().toggleStrike().run()}
                    disabled={disabled}
                    className={`p-2 rounded hover:bg-gray-100 disabled:opacity-50 ${editor.isActive('strike') ? 'bg-blue-100 text-blue-600' : 'text-gray-700'
                        }`}
                >
                    <Strikethrough size={16} />
                </button>

                <button
                    type="button"
                    onClick={() => editor.chain().focus().toggleCode().run()}
                    disabled={disabled}
                    className={`p-2 rounded hover:bg-gray-100 disabled:opacity-50 ${editor.isActive('code') ? 'bg-blue-100 text-blue-600' : 'text-gray-700'
                        }`}
                >
                    <Code size={16} />
                </button>

                <div className="w-px h-8 bg-gray-300 mx-1"></div>

                <button
                    type="button"
                    onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
                    disabled={disabled}
                    className={`px-3 py-2 rounded hover:bg-gray-100 text-sm font-medium disabled:opacity-50 ${editor.isActive('heading', { level: 1 }) ? 'bg-blue-100 text-blue-600' : 'text-gray-700'
                        }`}
                >
                    H1
                </button>

                <button
                    type="button"
                    onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
                    disabled={disabled}
                    className={`px-3 py-2 rounded hover:bg-gray-100 text-sm font-medium disabled:opacity-50 ${editor.isActive('heading', { level: 2 }) ? 'bg-blue-100 text-blue-600' : 'text-gray-700'
                        }`}
                >
                    H2
                </button>

                <button
                    type="button"
                    onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
                    disabled={disabled}
                    className={`px-3 py-2 rounded hover:bg-gray-100 text-sm font-medium disabled:opacity-50 ${editor.isActive('heading', { level: 3 }) ? 'bg-blue-100 text-blue-600' : 'text-gray-700'
                        }`}
                >
                    H3
                </button>

                <div className="w-px h-8 bg-gray-300 mx-1"></div>

                <button
                    type="button"
                    onClick={() => editor.chain().focus().toggleBulletList().run()}
                    disabled={disabled}
                    className={`p-2 rounded hover:bg-gray-100 disabled:opacity-50 ${editor.isActive('bulletList') ? 'bg-blue-100 text-blue-600' : 'text-gray-700'
                        }`}
                >
                    <List size={16} />
                </button>

                <button
                    type="button"
                    onClick={() => editor.chain().focus().toggleOrderedList().run()}
                    disabled={disabled}
                    className={`p-2 rounded hover:bg-gray-100 disabled:opacity-50 ${editor.isActive('orderedList') ? 'bg-blue-100 text-blue-600' : 'text-gray-700'
                        }`}
                >
                    <ListOrdered size={16} />
                </button>

                <button
                    type="button"
                    onClick={() => editor.chain().focus().toggleBlockquote().run()}
                    disabled={disabled}
                    className={`p-2 rounded hover:bg-gray-100 disabled:opacity-50 ${editor.isActive('blockquote') ? 'bg-blue-100 text-blue-600' : 'text-gray-700'
                        }`}
                >
                    <Quote size={16} />
                </button>

                <div className="w-px h-8 bg-gray-300 mx-1"></div>

                <button
                    type="button"
                    onClick={() => editor.chain().focus().undo().run()}
                    disabled={disabled || !editor.can().chain().focus().undo().run()}
                    className="p-2 rounded hover:bg-gray-100 disabled:opacity-50 text-gray-700"
                >
                    <Undo size={16} />
                </button>

                <button
                    type="button"
                    onClick={() => editor.chain().focus().redo().run()}
                    disabled={disabled || !editor.can().chain().focus().redo().run()}
                    className="p-2 rounded hover:bg-gray-100 disabled:opacity-50 text-gray-700"
                >
                    <Redo size={16} />
                </button>
            </div>

            {/* Editor */}
            <div className="p-4 min-h-[200px]">
                <EditorContent
                    editor={editor}
                    className="prose prose-sm max-w-none 
                        [&_.ProseMirror]:outline-none 
                        [&_.ProseMirror]:min-h-[150px]
                        [&_h1]:text-2xl [&_h1]:font-bold [&_h1]:mb-4
                        [&_h2]:text-xl [&_h2]:font-bold [&_h2]:mb-3
                        [&_h3]:text-lg [&_h3]:font-bold [&_h3]:mb-2
                        [&_ul]:list-disc [&_ul]:ml-6 [&_ul]:mb-4
                        [&_ol]:list-decimal [&_ol]:ml-6 [&_ol]:mb-4
                        [&_li]:mb-1
                        [&_blockquote]:border-l-4 [&_blockquote]:border-gray-300 [&_blockquote]:pl-4 [&_blockquote]:italic
                        [&_code]:bg-gray-100 [&_code]:px-1 [&_code]:rounded"
                />
            </div>
        </div>
    );
};