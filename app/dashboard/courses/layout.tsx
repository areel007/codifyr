import { CoursesNav } from "@/components/courses-nav";
import { AddCourse } from "@/components/ui/add-course";
import { createClient } from "@/lib/supabase/server";

export default async function CoursesLayout({ children }: Readonly<{ children: React.ReactNode }>) {

    const supabase = await createClient();

    const { data: user } = await supabase.auth.getUser();

    if (!user.user) {
        return <div>Error fetching user data</div>;
    }

    const { data: userProfile, error: userProfileError } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", user.user.id)
        .single();

    if (userProfileError) {
        console.error("Error fetching user profile:", userProfileError);
        return <div>Error fetching user profile</div>;
    }

    return (
        <div className="p-[20px] md:p-[40px] relative h-full">
            <CoursesNav />
            {children}
            <AddCourse role={userProfile?.role} />
        </div>
    )
}
