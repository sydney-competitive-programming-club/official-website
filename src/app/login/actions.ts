"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from 'next/cache';

const credentials = (form: FormData) => ({
  email: String(form.get("email") ?? "").trim(),
  password: String(form.get("password") ?? ""),
});

export async function login(formData: FormData) {
    const supabase = await createClient();

    const data = {
        email: formData.get('email') as string,
        password: formData.get('password') as string,
    };

    const { error } = await supabase.auth.signInWithPassword(data);

    if (error) {
        redirect('/error');
    }

    revalidatePath('/', 'layout');
    redirect('/account');
}

export async function signup(formData: FormData) {
    const supabase = await createClient();

    const data = {
        email: formData.get('email') as string,
        password: formData.get('password') as string,
        options: {
            data: {
                name: formData.get('name') as string,
                degree: formData.get('degree') as string,
                major: formData.get('major') as string,
                commencing_year: Number(formData.get('commencing_year')),
                graduation_year: Number(formData.get('graduation_year')),
            },
        },
    };

    const { error } = await supabase.auth.signUp(data);
    console.log(error);

    if (error) {
        redirect('/error');
    }

    revalidatePath('/', 'layout');
    redirect('/account');
}

