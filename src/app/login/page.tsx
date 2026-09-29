import { login, signup } from './actions';

export default function LoginPage() {
    return (
        <form>
            <label>Email</label>
            <input id="email" name="email" type="email" required />
            <label>Password</label>
            <input id="password" name="password" type="password" required />
            <button formAction={login}>Log In</button>
            <button formAction={signup}>Sign Up</button>
        </form>
    );
}
