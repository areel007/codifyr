"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

interface IProps {
    menu: {
        text: string;
        href: string;
        icon?: React.ReactNode;
    }[];
    closeMobileMenu: () => void;
}

export const MobileDashboardNav = ({ menu, closeMobileMenu }: IProps) => {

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

    return <div className="p-[20px] flex flex-col gap-[10px]">
        {menu.map((item, index) => (
            <Link key={index} href={item.href} onClick={closeMobileMenu}>
                <div className={`flex items-center gap-[10px] p-[10px] hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors rounded-md capitalize ${isActive(item.href)
                    ? "bg-black text-white dark:bg-white dark:text-black"
                    : "text-black dark:text-white"
                    }`}>
                    {item.icon && <span>{item.icon}</span>}
                    <span>{item.text}</span>
                </div>
            </Link>
        ))}
    </div>;
};