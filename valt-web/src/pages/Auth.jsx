import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser, registerUser } from "../services/api";
import useStore from "../store/useStore";

export default function Auth() {
  const navigate = useNavigate();
  const setAuth = useStore((state) => state.setAuth);
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const updateForm = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      if (mode === "register") {
        const registerResult = await registerUser({
          name: form.name,
          email: form.email,
          password: form.password,
        });
        if (!registerResult.success) {
          setMessage(registerResult.message || "Registration failed.");
          return;
        }
      }

      const loginResult = await loginUser({ email: form.email, password: form.password });
      if (loginResult.success) {
        setAuth({ user: loginResult.user, token: loginResult.token });
        setMessage("Authentication successful.");
        navigate("/account");
      } else {
        setMessage(loginResult.message || "Authentication failed.");
      }
    } catch {
      setMessage("Unable to reach authentication service.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-md px-4 pt-8">
      <h1 className="text-3xl font-extrabold">{mode === "login" ? "Sign In" : "Create Account"}</h1>
      <div className="mt-5 flex gap-2">
        <button onClick={() => setMode("login")} className={`rounded-full px-4 py-2 text-sm ${mode === "login" ? "bg-black text-white" : "bg-neutral-100"}`}>
          Login
        </button>
        <button onClick={() => setMode("register")} className={`rounded-full px-4 py-2 text-sm ${mode === "register" ? "bg-black text-white" : "bg-neutral-100"}`}>
          Register
        </button>
      </div>

      <form onSubmit={handleSubmit} className="mt-6 space-y-3 rounded-xl border border-neutral-200 p-5">
        {mode === "register" && (
          <input
            className="w-full rounded-md border border-neutral-300 px-3 py-2"
            placeholder="Full name"
            value={form.name}
            onChange={(e) => updateForm("name", e.target.value)}
            required
          />
        )}
        <input
          className="w-full rounded-md border border-neutral-300 px-3 py-2"
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={(e) => updateForm("email", e.target.value)}
          required
        />
        <input
          className="w-full rounded-md border border-neutral-300 px-3 py-2"
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={(e) => updateForm("password", e.target.value)}
          required
        />
        <button disabled={loading} className="w-full rounded-md bg-black px-4 py-3 text-sm font-semibold text-white disabled:opacity-60">
          {loading ? "Please wait..." : mode === "login" ? "Login" : "Register"}
        </button>
      </form>
      {message && <p className="mt-3 text-sm text-neutral-700">{message}</p>}
    </div>
  );
}
