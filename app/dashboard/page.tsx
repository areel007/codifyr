// Dashboard.tsx
// import { UserProfileForm } from "@/components/user-profile-form";
import { createClient } from "@/lib/supabase/server";
import Image from "next/image";

export default async function Dashboard() {
    const supabase = await createClient();
    const { data, error } = await supabase.auth.getUser();

    if (error || !data.user) {
        return <div>Error fetching user data</div>;
    }

    const userId = data.user?.id;

    // Fetch current user's profile specifically
    const { data: userProfile, error: userProfileError } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", userId)
        .single();

    if (userProfileError) {
        console.error("Error fetching user profile:", userProfileError);
        return <div>Error fetching user profile</div>;
    }

    // Fix: Use first_name if available, otherwise fallback to email
    const displayName = userProfile.first_name || userProfile.email || "User";

    return (
        <div className="w-full h-full p-[20px] md:p-[40px]">
            <div className="flex flex-col gap-[20px] pt-[50px]">
                <div className="relative h-auto md:h-[150px] p-[20px] bg-zinc-100 dark:bg-black/[.9] rounded-lg flex flex-col justify-center group">
                    <h1 className="relative z-[1] text-normal md:text-xl font-[600] w-full">Hello {displayName.charAt(0).toUpperCase() + displayName.slice(1)}! <br /> <span className="text-[14px] md:text-base">Welcome to your dashboard</span></h1>
                    <Image alt="codifyr" src="/images/lms.png" width={300} height={300} className="absolute bottom-0 right-0 w-[200px] md:w-[300px] group-hover:scale-[1.1] transition-all duration-500 ease-in-out group-hover:grayscale-[.9]" />
                </div>
            </div>
        </div>
    );
}