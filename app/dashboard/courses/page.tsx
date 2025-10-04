import { CourseCard } from "@/components/ui/course-card";
import { createClient } from "@/lib/supabase/server";

export default async function Courses() {
  const supabase = await createClient();
  let initCourses;

  // Get current user
  const { data: user, error: userError } = await supabase.auth.getUser();
  if (userError) {
    console.error("Error fetching user data:", userError);
    return <div className="w-full h-full text-red-500 text-center">Error fetching user data</div>;
  }

  const userId = user?.user?.id;

  // Get current user's profile
  const { data: currentUserProfile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", userId)
    .single();

  // fetch user stack
  const { data: currentUserStack } = await supabase
    .from("stacks")
    .select("*")
    .eq("id", currentUserProfile?.stack_id)
    .single();

  // Fetch all courses
  const { data: courses, error: coursesError } = await supabase
    .from("courses")
    .select("*");

  if (coursesError) {
    console.error("Courses error:", coursesError);
    return (
      <div className="w-full h-full text-red-500 text-center">
        Error loading courses: {coursesError.message}
      </div>
    );
  }

  if (!courses || courses.length === 0) {
    return (
      <div className="w-full h-full text-gray-500">
        No courses found.
      </div>
    );
  }

  // Get all unique instructor IDs
  const instructorIds = [...new Set(courses.map(c => c.instructor_id))]
    .filter(id => id != null && id !== "");

  // Fetch instructor profiles
  let profilesMap: Record<string, any> = {};
  if (instructorIds.length > 0) {
    const { data: profiles, error: profilesError } = await supabase
      .from("profiles")
      .select("id, first_name, last_name, role")
      .in("id", instructorIds);

    if (profilesError) {
      console.error("Profiles error:", profilesError);
    } else if (profiles && profiles.length > 0) {
      profilesMap = profiles.reduce((acc, profile) => {
        acc[profile.id] = profile;
        return acc;
      }, {} as Record<string, any>);
    }
  }

  // Get current user's enrollments
  const { data: enrollments, error: enrollmentsError } = await supabase
    .from("enrollments")
    .select("course_id")
    .eq("student_id", userId);

  if (enrollmentsError) {
    console.error("Error fetching enrollments:", enrollmentsError);
  }

  const enrolledCourseIds = new Set(enrollments?.map(e => e.course_id) || []);
  const isEnrolled = (courseId: string) => enrolledCourseIds.has(courseId);

  if (currentUserProfile.role === "admin" || currentUserProfile.role === "instructor") {
    initCourses = courses;
  } else {
    initCourses = courses.filter(c => c.stack_id === currentUserProfile.stack_id);
  }



  // Render courses - no more function props needed
  return (
    <div className="w-full h-full">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[20px]">
        {initCourses.map((course: any) => {
          const instructorId = course.instructor_id;
          const creatorProfile = profilesMap[instructorId];

          const creatorName = creatorProfile
            ? `${creatorProfile.first_name || ""} ${creatorProfile.last_name || ""}`.trim() || "Unnamed User"
            : "Unknown Creator";

          return (
            <CourseCard
              key={course.id}
              title={course.title}
              instructor={creatorName}
              role={currentUserProfile?.role}
              description={course.description}
              courseId={course.id}
              studentId={userId as string}
              isEnrolled={isEnrolled(course.id)}
            />
          );
        })}
      </div>
    </div>
  );
}