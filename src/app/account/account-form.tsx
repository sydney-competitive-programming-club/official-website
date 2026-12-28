import { saveProfile } from "./actions";

const FIELDS = [
  ["name", "Name"], ["cf_handle", "Codeforces handle"], ["gender", "Gender (optional)"], ["studying", "Currently studying"],
  ["sid", "SID (USyd students)"], ["unikey", "Unikey (USyd students)"], ["degree", "Degree"], ["major", "Major"],
  ["commencing_year", "Commencing year"], ["graduation_year", "Graduation year"],
];
const input = "mt-1 w-full border border-[#7a3b10] bg-black p-3";

export default function AccountForm({ member }: { member: Record<string, string | number | boolean | null> }) {
  return (
    <form action={saveProfile} className="grid gap-5 md:grid-cols-2">
      {FIELDS.map(([key, label]) => (
        <label key={key}>{label}
          <input className={input} name={key} defaultValue={String(member[key] ?? "")}
            {...(key.endsWith("year") ? { type: "number", min: 2000, max: 2100 } : { maxLength: key === "cf_handle" ? 24 : 100 })} />
        </label>
      ))}
      <label>Enrolment
        <select className={input} name="residency" defaultValue={String(member.residency ?? "")}>
          <option value="">Prefer not to say</option>
          <option value="domestic">Domestic</option>
          <option value="international">International</option>
        </select>
      </label>
      <label className="flex items-center gap-3 md:col-span-2">
        <input type="checkbox" name="is_subscribed" defaultChecked={Boolean(member.is_subscribed)} className="size-5" />
        Send me the newsletter
      </label>
      <button className="btn cut cursor-pointer justify-self-start">Save details</button>
    </form>
  );
}
