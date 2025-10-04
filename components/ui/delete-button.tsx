import { Trash } from "lucide-react";

interface IProps {
    handleDelete: (id: string) => void;
    courseId: string;
}

export const DeleteButton = ({ handleDelete, courseId }: IProps) => {
    return <Trash onClick={() => handleDelete(courseId)} className="w-5 h-5 hover:scale-[1.2] transition-transform ease-in cursor-pointer text-orange-500" />;
};