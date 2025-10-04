import { Squares2X2Icon, UserIcon } from "@heroicons/react/24/solid";
import { BarChart2, BookIcon } from "lucide-react";

export const MENU = [
    {
        text: "dashboard",
        href: "/dashboard",
        icon: <Squares2X2Icon className="w-5 h-5" />
    },
    {
        text: "profile",
        href: "/dashboard/profile",
        icon: <UserIcon className="w-5 h-5" />
    },
    {
        text: "courses",
        href: "/dashboard/courses",
        icon: <BookIcon className="w-5 h-5" />
    },
]