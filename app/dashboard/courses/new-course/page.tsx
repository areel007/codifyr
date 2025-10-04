import { CourseForm } from "@/components/course-form";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { addCourse } from "@/app/actions/course";

export default async function NewCourse() {
    const supabase = await createClient();

    // Get current user
    const {
        data: { user },
        error: userError,
    } = await supabase.auth.getUser();

    // fetch user
    const { data: userProfile, error: userProfileError } = await supabase.from("profiles").select("*").eq("id", user?.id).single();

    if (userError) {
        console.error("Error fetching user data:", userError);
        throw new Error("Could not load user data");
    }

    if (userProfile.role === "student") {
        redirect("/dashboard/courses");
    }

    // ✅ Fetch all stacks so creator can choose
    const { data: stacks, error: stacksError } = await supabase
        .from("stacks")
        .select("id, name, description");

    if (stacksError) {
        console.error("Error fetching stacks:", stacksError);
        throw new Error("Could not load stacks");
    }

    const handleSubmit = async (formData: FormData) => {
        "use server";


        await addCourse(formData);
    };

    return <CourseForm handleSubmit={handleSubmit} stack={stacks ?? []} />;
}
