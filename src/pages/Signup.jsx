import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import Field from "../components/Field";
import { useUser } from "../context/UserContext";
import "./Auth.css";

const INITIAL = {
  fullName: "",
  phone: "",
  email: "",
  password: "",
  company: "",
  isAgency: "yes",
};

export default function Signup() {
  const navigate = useNavigate();
  const { saveUser } = useUser();
  const [form, setForm] = useState(INITIAL);

  const handleChange = (key) => (e) =>
    setForm((prev) => ({ ...prev, [key]: e.target.value }));

  const requiredFilled =
    form.fullName.trim() && form.phone.trim() && form.email.trim() && form.password.trim();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!requiredFilled) return;
    saveUser(form);
    navigate("/account");
  };

  return (
    <form className="auth" onSubmit={handleSubmit}>
      <div className="auth__header">
        <h1>
          Create your
          <br />
          PopX account
        </h1>
      </div>

      <div className="auth__body">
        <Field
          id="fullName"
          label="Full Name"
          required
          placeholder="Marry Doe"
          value={form.fullName}
          onChange={handleChange("fullName")}
        />
        <Field
          id="phone"
          label="Phone number"
          required
          placeholder="Marry Doe"
          value={form.phone}
          onChange={handleChange("phone")}
        />
        <Field
          id="email"
          label="Email address"
          required
          placeholder="Marry Doe"
          value={form.email}
          onChange={handleChange("email")}
        />
        <Field
          id="password"
          label="Password"
          required
          type="password"
          placeholder="Marry Doe"
          value={form.password}
          onChange={handleChange("password")}
        />
        <Field
          id="company"
          label="Company name"
          placeholder="Marry Doe"
          value={form.company}
          onChange={handleChange("company")}
        />

        <div className="agency">
          <span className="agency__label">
            Are you an Agency?<span className="req">*</span>
          </span>
          <div className="agency__options">
            <label className="radio">
              <input
                type="radio"
                name="isAgency"
                value="yes"
                checked={form.isAgency === "yes"}
                onChange={handleChange("isAgency")}
              />
              <span className="radio__dot" />
              Yes
            </label>
            <label className="radio">
              <input
                type="radio"
                name="isAgency"
                value="no"
                checked={form.isAgency === "no"}
                onChange={handleChange("isAgency")}
              />
              <span className="radio__dot" />
              No
            </label>
          </div>
        </div>
      </div>

      <div className="auth__footer">
        <button className="btn btn--primary" type="submit">
          Create Account
        </button>
        <p className="auth__switch">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </form>
  );
}
