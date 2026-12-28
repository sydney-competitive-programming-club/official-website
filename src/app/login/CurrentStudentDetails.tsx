"use client";

import { useState } from "react";

const field = "mt-1 w-full border border-[#7a3b10] bg-black p-3";

export default function CurrentStudentDetails() {
    const [isUsydStudent, setIsUsydStudent] = useState(false);

    return (
        <>
            <label className="flex items-center gap-3 md:col-span-2">
                <input 
                    type="checkbox"
                    name="is_usyd_student"
                    checked={isUsydStudent}
                    onChange={(e) => setIsUsydStudent(e.target.checked)}
                    className="size-5"
                />
                I am currently a University of Sydney student
            </label>

            {isUsydStudent && (
                <>
                    <label>
                        SID
                        <input
                            className={field}
                            name="sid"
                            required
                        />
                    </label>

                    <label>
                        Unikey
                        <input
                            className={field}
                            name="unikey"
                            required
                        />
                    </label>
                </>
            )}
        </>
    );
}
