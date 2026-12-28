import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';

export default async function Profile() {
    const supabase = await createClient();
    const { data: claimsData } = await supabase.auth.getClaims();

    if (!claimsData) {
        redirect('/login');
    }

    return (
        <>
            <h1>Welcome in!</h1>
            <h1>{claimsData.claims.email}</h1>
            <form action="/auth/signout" method="post">
                <button type="submit">
                    Sign Out
                </button>
            </form>
        </>
    );
}
