import { login, signup } from "@/actions/auth";

export default function LoginPage() {
  return (
    <form className="flex flex-col gap-4">
      <label htmlFor="email">Email</label>
      <input type="email" id="email" name="email" required />
      <label htmlFor="password">Password</label>
      <input type="password" id="password" name="password" required />
      <button formAction={login} type="submit">
        Login
      </button>
      <button formAction={signup} type="submit">
        Signup
      </button>
    </form>
  );
}
