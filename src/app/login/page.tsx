"use client"

import { useState } from "react";
import { login, signup } from './actions';
import Link from 'next/link';

type AuthFormProps = {
    swapFunction: () => void;
}

function LoginForm({ swapFunction }: AuthFormProps) {
    return (
        <div className="">
            <h1 className="text-center text-[30px]">Login</h1>
            <form>
                <div className="flex flex-col gap-8">
                    <div className="flex flex-col">
                        <label>Email</label>
                        <input 
                            id="email"
                            name="email"
                            type="email"
                            className="border"
                            required
                        />
                    </div>

                    <div className="flex flex-col">
                        <label>Password</label>
                        <input 
                            id="password"
                            name="password"
                            type="password"
                            className="border"
                            required
                        />
                    </div>
                </div>

                <div className="flex justify-center mt-8">
                    <button className="border p-2 rounded-md hover:bg-blue-50" formAction={login}>Log In</button>
                </div>
                <div>
                    <p className="pt-2 text-center">Not sign up yet? <span onClick={swapFunction} className="underline cursor-pointer">Sign up</span></p>
                </div>
            </form>
        </div>
    );
}

function SignupForm({ swapFunction }: AuthFormProps) {
    return (
        <div className="">
            <h1 className="text-center text-[30px]">Sign up</h1>
            <form>
                <div className="flex flex-col gap-8">
                    <div className="flex flex-col">
                        <label>Email</label>
                        <input 
                            id="email"
                            name="email"
                            type="email"
                            className="border"
                            required
                        />
                    </div>

                    <div className="flex flex-col">
                        <label>Password</label>
                        <input 
                            id="password"
                            name="password"
                            type="password"
                            className="border"
                            required
                        />
                    </div>
                </div>

                <div className="flex justify-center mt-8">
                    <button className="border p-2 rounded-md hover:bg-blue-50" formAction={signup}>Sign Up</button>
                </div>
                <div>
                    <p className="pt-2 text-center">Have an account? <span onClick={swapFunction} className="underline cursor-pointer">Log in</span></p>
                </div>
            </form>
        </div>
    );
}

export default function Login() {
    
    const [isLogin, setIsLogin] = useState<boolean>(true);

    return (
        <>
            <div className="">
                <div className="p-10 border rounded-lg m-10 md:mx-auto my-10 max-w-130 md:max-w-100">
                    {isLogin && (
                        <LoginForm swapFunction={() => setIsLogin(false)}/>
                    )}
                    {!isLogin && (
                        <SignupForm swapFunction={() => setIsLogin(true)}/>
                    )}
                </div>
                <div className="flex justify-center">
                    <Link href="/" className="border p-2 rounded-md">Go back to main page</Link>
                </div>
            </div>
        </>
    );
}
