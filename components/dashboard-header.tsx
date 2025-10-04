"use client";

import { usePathname } from "next/navigation";
import { BellIcon, MenuIcon, XIcon } from "lucide-react";
import { LogoutIcon } from "./logout-icon";
import { useEffect, useState } from "react";
import { MobileDashboardNav } from "./mobile-dashboard-nav";
import { MENU } from "@/utils/constants";

interface IProps {
    stack: string;
}

export const DashboardHeader = ({ stack }: IProps) => {
    const pathname = usePathname();
    const [mounted, setMounted] = useState(false);
    const [isMobileMenuOut, setisMobileMenuOut] = useState(false);

    // Ensure component is mounted before rendering dynamic content
    useEffect(() => {
        setMounted(true);
    }, []);

    // Helper function to format page title
    const getPageTitle = (pathname: string) => {
        if (pathname.includes("courses")) {
            return "Courses";
        }

        if (pathname.includes("lessons")) {
            return "Lessons";
        }

        if (pathname.includes("assessments")) {
            return "Assessments";
        }

        const lastSegment = pathname.split("/").pop() || "";
        if (!lastSegment) return "Dashboard";

        // Capitalize first letter and replace hyphens with spaces
        return lastSegment
            .charAt(0)
            .toUpperCase() +
            lastSegment
                .slice(1)
                .replace(/-/g, " ");
    };

    // // Helper function to format stack display
    // const getStackDisplay = (stack: string) => {
    //     switch (stack) {
    //         case "product":
    //             return "product design";
    //         case "web":
    //             return "web development";
    //         case "mobile":
    //             return "mobile development";
    //         default:
    //             return stack;
    //     }
    // };

    // Show loading state or simple fallback until mounted
    if (!mounted) {
        return (
            <div className="sticky top-0 w-full z-[10]">
                <div className="absolute inset-0 bg-white dark:bg-black bg-[radial-gradient(#2e2e2e_1px,transparent_1px)] [background-size:18px_18px]">
                </div>
                <div className="relative flex justify-between items-center p-[20px]">
                    <h1 className="text-xl dark:text-white/[.6]">Loading...</h1>
                    <div className="flex items-center gap-[10px]">
                        <BellIcon className="w-6 h-6 text-gray-500 dark:text-white/[.6] cursor-pointer" />
                        <LogoutIcon />
                    </div>
                </div>
            </div>
        );
    }

    return (
        <>
            <div className="sticky top-0 w-full z-[10]">
                <div className="absolute inset-0 bg-white dark:bg-black bg-[radial-gradient(#2e2e2e_1px,transparent_1px)] [background-size:18px_18px]">
                </div>
                <div className="relative flex justify-between items-start p-[20px]">
                    <div className="flex flex-col justify-center gap-[5px]">
                        <div className="" onClick={() => setisMobileMenuOut(!isMobileMenuOut)}>
                            {isMobileMenuOut ? (
                                <XIcon className="cursor-pointer block md:hidden" />
                            ) : (
                                <MenuIcon className="cursor-pointer block md:hidden" />
                            )}
                        </div>
                        <h1 className="text-xl dark:text-white/[.6]">
                            {getPageTitle(pathname)}
                        </h1>
                    </div>
                    <div className="flex items-center gap-[10px]">
                        <BellIcon className="w-6 h-6 text-gray-500 dark:text-white/[.6] cursor-pointer" />
                        <LogoutIcon />
                    </div>
                </div>

                <div className={`bg-black fixed w-full h-screen z-[1] transition-transform ease-in duration-200 ${isMobileMenuOut ? "translate-x-0" : "translate-x-[100%]"}`}>
                    <MobileDashboardNav menu={MENU} closeMobileMenu={() => setisMobileMenuOut(false)} />
                </div>
            </div>

        </>
    );
};