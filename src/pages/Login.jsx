import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import Field from "../components/Field";
import "./Auth.css";

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });

  const canSubmit = form.email.trim() !== "" && form.password.trim() !== "";

  const handleChange = (key) => (e) =>
    setForm((prev) => ({ ...prev, [key]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!canSubmit) return;
    navigate("/account");
  };

  return (
    <form className="auth" onSubmit={handleSubmit}>
      <div className="auth__header">
        <h1>
          Signin to your
          <br />
          PopX account
        </h1>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit,</p>
      </div>

      <div className="auth__body">
        <Field
          id="email"
          label="Email Address"
          placeholder="Enter email address"
          value={form.email}
          onChange={handleChange("email")}
        />
        <Field
          id="password"
          label="Password"
          type="password"
          placeholder="Enter password"
          value={form.password}
          onChange={handleChange("password")}
        />
      </div>

      <div className="auth__footer">
        <button className="btn btn--primary" type="submit" disabled={!canSubmit}>
          Login
        </button>
        <p className="auth__switch">
          New to PopX? <Link to="/signup">Create an account</Link>
        </p>
      </div>
    </form>
  );
}
