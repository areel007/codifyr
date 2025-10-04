"use client";

import { Plus, X } from "lucide-react";
import { useRouter, usePathname } from "next/navigation";

type TProps = {
    role: string
}

export const AddCourse = ({ role }: TProps) => {
    const router = useRouter();
    const pathname = usePathname();

    const handleAddCourse = () => {
        router.push("/dashboard/courses/new-course");
    };

    const handleClose = () => {
        router.back();
    };


    return role !== "student" ? <div onClick={pathname === "/dashboard/courses/new-course" ? handleClose : handleAddCourse} className="fixed bottom-10 right-10 w-[40px] h-[40px] rounded-full bg-white flex items-center justify-center shadow-md hover:shadow-lg transition-all cursor-pointer">
        {pathname === "/dashboard/courses/new-course" ? (
            <X className="text-black" size={24} />
        ) : (
            <Plus className="text-black" size={24} />
        )}
    </div> : null
}