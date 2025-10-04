"use client";

interface IProps {
    handleEnroll: (courseId: string, studentId: string) => void;
    courseId: string;
    studentId: string;
    isEnrolled: boolean,
}

export const EnrollButton = ({ handleEnroll, courseId, studentId, isEnrolled }: IProps) => {

    const handleReload = () => {
        window.location.reload();
    }

    return <div onClick={handleReload}>
        {isEnrolled && <button className="bg-green-500 rounded-md px-4 py-2 hover:bg-green-600" onClick={() => handleEnroll(courseId, studentId)}>
            Enroll Course
        </button>}
    </div>;
};