import { createClient } from '@/lib/supabase/server'

export default async function Home() {
    const supabase = createClient();

    const { data, error } = await supabase
        .from('members')
        .select();

    console.log(data, data.length);
    console.log(error);

    if (error) {
        return <p>Error: {error.message}</p>
    }

    return (
        <>
            <h1>Hi, this is the main page.</h1>
            <button>Go Login</button>
        </>
    );
}
