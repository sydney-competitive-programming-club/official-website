'use client'

import { createClient } from '@/lib/supabase/client';
import { useCallback, useEffect, useState } from 'react';

type Claims = { sub: string; email?: string; [key: string]: unknown };

export default function AccountForm({ claims }: { claims: Claims | null }) {
    const supabase = createClient();

    const [name, setName] = useState<string | null>(null);

    const getProfile = useCallback(async () => {
        try {
            if (!claims?.sub) {
                return;
            }

            const { data, error, status } = await supabase
                .from('members')
                .select(`name`)
                .eq('id', claims.sub)
                .single();

            if (error && status !== 406) {
                console.log(error);
                throw error;
            }

            if (data) {
                setName(data.name);
            }
        } catch (error) {
            alert('Error loading user data!');
        }
    }, [claims, supabase]);

    getProfile();
    
    return (
    <div>
        <h1>Hello! {name}</h1>
    </div>
    );
}
