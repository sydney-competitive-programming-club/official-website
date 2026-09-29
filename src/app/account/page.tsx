import { createClient } from '@/lib/supabase/server';
import AccountForm from './account-form';


export default async function Account() {
    const supabase = await createClient();

    const { data: claimsData } = await supabase.auth.getClaims();
    console.log(claimsData);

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
