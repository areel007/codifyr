import { Avatar } from "@/components/ui/avatar";
import { UserProfileForm } from "@/components/user-profile-form";
import { createClient } from "@/lib/supabase/server";
import { updateProfile } from "@/app/actions/update-profile";

export default async function ProfilePage() {
    const supabase = await createClient();
    const { data, error } = await supabase.auth.getUser();

    if (error || !data.user) return <div>Error fetching user data</div>;

    const userId = data.user.id;

    const { data: userProfile, error: userProfileError } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", userId)
        .single();

    if (userProfileError) return <div>Error fetching user profile</div>;

    const { data: userStack, error: userStackError } = await supabase.from("stacks").select("*").eq("id", userProfile.stack_id).single();

    if (userStackError) return <div>Error fetching user stack</div>;

    return (
        <div className="w-full h-full p-5 md:p-10">
            <div className="flex flex-col gap-5">
                <div className="w-full p-5 bg-black rounded-lg flex flex-col gap-2">
                    <Avatar
                        userId={userId}
                        existingAvatarUrl={userProfile.avatar_url}
                        existingProfile={userProfile}
                    />
                    <h1 className="leading-5 text-xl font-semibold text-white capitalize">
                        {userProfile.first_name} {userProfile.last_name}
                    </h1>
                    <span className="text-sm text-white/[0.6] font-light capitalize">
                        {(userProfile.role === "student" ? userStack.name + " | " : null)} {userProfile.role || "Not specified"}
                    </span>
                </div>

                <UserProfileForm
                    userId={userId}
                    action={updateProfile}
                    existingProfile={userProfile}
                />
            </div>
        </div>
    );
}
