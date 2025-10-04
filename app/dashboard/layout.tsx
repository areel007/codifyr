// DashboardLayout.tsx
import { DashboardHeader } from "@/components/dashboard-header";
import { DashboardNav } from "@/components/dashboard-nav";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export default async function DashboardLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    const supabase = await createClient();

    const { data: authData, error: userIdError } = await supabase.auth.getUser();

    if (userIdError || !authData.user) {
        // Redirect to login if not authenticated
        redirect("/login");
    }

    const { data: user, error: userError } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", authData.user.id)
        .single();

    if (userError || !user) {
        console.error("Error fetching user profile:", userError);
        return <div>Error fetching user profile</div>;
    }

    return (
        <div className="relative block md:grid grid-cols-[300px_1fr] h-[calc(100vh-68px)]">
            <DashboardNav />
            <div className="w-[300px] aria-hidden hidden md:block"></div>
            <main className="">
                <DashboardHeader stack={user.role} />
                {children}
            </main>
        </div>
    );
}