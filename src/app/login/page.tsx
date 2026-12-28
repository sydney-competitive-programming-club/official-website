import CurrentStudentDetails from "./CurrentStudentDetails";

import Link from "next/link";
import Header from "@/app/components/Header";
import { login, signup } from "./actions";

const MESSAGES: Record<string, string> = {
  badlogin: "That email and password don’t match. Please try again.",
  unconfirmed: "Confirm your email first, using the link we sent you.",
  check: "Check your email for a confirmation link.",
  confirm: "If you’ve confirmed your email, log in below.",
  weak: "Choose a longer or less common password.",
  failed: "We couldn’t create the account. Please try again shortly.",
};

const field = "mt-1 w-full border border-[#7a3b10] bg-black p-3";

const DETAILS = [
    ["name", "Full Name"],
    ["degree", "Degree"],
    ["major", "Major"],
    ["commencing_year", "Commencing year"],
    ["graduation_year", "Graduation year"],
];

export default async function Login({ searchParams }: { searchParams: Promise<{ mode?: string; message?: string }> }) {

  const { mode, message } = await searchParams;
  const joining = mode === "signup";

  return (
    <>
      <Header />
      <main className={`mx-auto w-full px-6 py-14 ${joining ? "max-w-3xl" : "max-w-md"}`}>
        <h1 className="page-title text-[3.75rem] mb-8">{joining ? "Join SCPC" : "Log in"}</h1>
        {message && MESSAGES[message] && <p role="status" className="mb-5 border-l-4 border-(--orange) bg-neutral-900 p-4">{MESSAGES[message]}</p>}
        <div className="card cut"><div className="cut">
          <form action={joining ? signup : login} className={joining ? "grid gap-5 md:grid-cols-2" : "flex flex-col gap-5"}>
            <label>Email<input className={field} name="email" type="email" autoComplete="email" required /></label>
            <label>Password<input className={field} name="password" type="password" required
              autoComplete={joining ? "new-password" : "current-password"} minLength={joining ? 8 : undefined} /></label>
            {joining && (
              <>
                {DETAILS.map(([key, label]) => (
                  <label key={key}>{label}
                    <input className={field} name={key} required
                      {...(key.endsWith("year") ? { type: "number", min: 2000, max: 2099 } : { maxLength: 100 })} />
                  </label>
                ))}
                <CurrentStudentDetails />
                <label>Domestic or International
                  <select className={field} name="residency" defaultValue="domestic">
                    <option value="domestic">Domestic</option>
                    <option value="international">International</option>
                  </select>
                </label>
                <label className="flex items-center gap-3 md:col-span-2">
                  <input type="checkbox" name="is_subscribed" className="size-5" />Send me the newsletter
                </label>
                <p className="text-sm text-neutral-300 md:col-span-2">SCPC execs use these details to run the club. The public only sees group totals.</p>
              </>
            )}
            <button className="btn cut cursor-pointer md:col-span-2">{joining ? "Create account" : "Log in"}</button>
          </form>
          {!joining && <p className="mt-4 text-center"><Link className="underline" href="/forgot">Forgot your password?</Link></p>}
          <p className="mt-5 text-center">
            {joining ? "Have an account? " : "New here? "}
            <Link className="text-(--amber) underline" href={joining ? "/login" : "/login?mode=signup"}>{joining ? "Log in" : "Sign up"}</Link>
          </p>
        </div></div>
      </main>
    </>
  );
}
