import { useNavigate } from "react-router-dom";
import "./Welcome.css";

export default function Welcome() {
  const navigate = useNavigate();

  return (
    <div className="welcome">
      <div className="welcome__art" aria-hidden="true">
        <svg viewBox="0 0 240 240" className="welcome__mark">
          <circle cx="120" cy="120" r="118" fill="var(--purple-100)" />
          <circle cx="120" cy="120" r="78" fill="var(--purple-200)" opacity="0.6" />
          <path
            d="M86 150V90a8 8 0 0 1 8-8h26c19 0 31 11 31 28s-12 28-31 28h-12v12a8 8 0 0 1-8 8h-6a8 8 0 0 1-8-8Z"
            fill="var(--purple-900)"
          />
          <path
            d="M118 100h10c8 0 13 4.5 13 10s-5 10-13 10h-10v-20Z"
            fill="var(--purple-100)"
          />
        </svg>
      </div>

      <div className="welcome__content">
        <h1>Welcome to PopX</h1>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit,</p>

        <button
          className="btn btn--primary"
          onClick={() => navigate("/signup")}
        >
          Create Account
        </button>
        <button
          className="btn btn--secondary"
          onClick={() => navigate("/login")}
        >
          Already Registered? Login
        </button>
      </div>
    </div>
  );
}
