"use client";

import Link from "next/link"
import { usePathname } from "next/navigation";

import { MENU } from "@/utils/constants"


export const DashboardNav = () => {

    return (
        <aside className="w-[300px] h-full fixed top-0 left-0 bg-gray-50 dark:bg-transparent hidden md:block border-r border-white/[.05]">

            <div className="relative flex justify-center items-center p-[20px] text-black dark:text-white">
                <span className="relative text-2xl font-[800]">Codifyr</span>
            </div>
            <div className="p-[20px] flex flex-col gap-[5px] h-full">
                {MENU.map((item, index) => <Nav key={index} text={item.text} href={item.href} icon={item.icon} />)}
            </div>
        </aside>
    )
}

type TNavProps = {
    text: string;
    href: string;
    icon?: React.ReactNode;
}

const Nav = ({ text, href, icon }: TNavProps) => {
    const pathname = usePathname();

    const isActive = (href: string) => {
        // Special case for dashboard root - exact match only
        if (href === '/dashboard') {
            return pathname === '/dashboard';
        }

        // For other routes, check if pathname starts with href
        // but make sure we don't match partial segments
        if (pathname === href) {
            return true;
        }

        return pathname.startsWith(href + '/');
    };

    return (
        <Link href={href}>
            <div className={`flex items-center gap-[10px] p-[10px] hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors rounded-md ${isActive(href)
                ? "bg-black text-white dark:bg-white dark:text-black"
                : "text-black dark:text-white"
                }`}>
                {icon && <span>{icon}</span>}
                <span className="capitalize">{text}</span>
            </div>
        </Link>
    )
}