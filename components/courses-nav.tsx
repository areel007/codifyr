"use client";

import { usePathname } from "next/navigation";

export const CoursesNav = () => {
    const pathname = usePathname();

    // Define navigation items with their exact paths
    const navItems = [
        { href: '/dashboard/courses', label: 'Courses', exact: true },
    ];

    const isActive = (href: string, exact: boolean = false) => {
        // Special case for courses - should be active on both /dashboard/courses and any /dashboard/lessons path
        if (href === '/dashboard/courses') {
            return pathname === '/dashboard/courses' || pathname.startsWith('/dashboard/lessons');
        }

        if (exact) {
            return pathname === href;
        }
        return pathname.startsWith(href);
    };

    // Check if we should hide the navigation
    const shouldHideNav = () => {
        // Hide on new course page
        if (pathname === "/dashboard/courses/new-course") {
            return true;
        }

        // Hide on individual course pages (UUID pattern)
        // Pattern: /dashboard/courses/[uuid] or /dashboard/courses/[uuid]/anything
        const uuidPattern = /^\/dashboard\/courses\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}(?:\/.*)?$/i;
        if (uuidPattern.test(pathname)) {
            return true;
        }

        return false;
    };

    // Don't render navigation if we should hide it
    if (shouldHideNav()) {
        return null;
    }

    return (
        <nav className="mb-[20px] overflow-x-auto overflow-y-hidden">
            <ul className="flex items-center gap-[20px] h-[40px] border-b max-w-[200px] min-w-[200px]">
                {navItems.map((item) => (
                    <li
                        key={item.href}
                        className={`h-full flex items-center ${isActive(item.href, item.exact) ? 'border-b border-white' : ''}`}
                    >
                        <div
                            className={`px-2 py-1 rounded transition-colors text-white font-medium `}
                        >
                            {item.label}
                        </div>
                    </li>
                ))}
            </ul>
        </nav>
    );
};