import { createClient } from '@/lib/supabase/server';

export default async function Instruments() {
    const supabase = await createClient();
    const { data: courses } = await supabase.from("courses").select();

    return <pre>{JSON.stringify(courses, null, 2)}</pre>
}