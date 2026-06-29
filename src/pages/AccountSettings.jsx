import { useUser } from "../context/UserContext";
import "./AccountSettings.css";

function getInitials(name) {
  if (!name || !name.trim()) return "?";
  const parts = name.trim().split(/\s+/);
  const first = parts[0]?.[0] || "";
  const last = parts.length > 1 ? parts[parts.length - 1][0] : "";
  return (first + last).toUpperCase();
}

export default function AccountSettings() {
  const { user } = useUser();

  const displayName = user.fullName || "Marry Doe";
  const displayEmail = user.email || "Marry@Gmail.Com";

  return (
    <div className="account">
      <header className="account__topbar">
        <h1>Account Settings</h1>
      </header>

      <div className="account__card">
        <div className="account__profile">
          <div className="avatar">
            <span>{getInitials(displayName)}</span>
            <button className="avatar__badge" aria-label="Change photo" type="button">
              <svg viewBox="0 0 24 24" width="13" height="13" fill="none">
                <path
                  d="M9 3.5h6l1.2 2H19a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2h2.8L9 3.5Z"
                  fill="white"
                />
                <circle cx="12" cy="13" r="3.4" fill="var(--purple-900)" />
              </svg>
            </button>
          </div>
          <div className="account__identity">
            <p className="account__name">{displayName}</p>
            <p className="account__email">{displayEmail}</p>
          </div>
        </div>

        <p className="account__bio">
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam
          Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam
          Erat, Sed Diam
        </p>

        <div className="account__divider" />
        <div className="account__divider" />
      </div>
    </div>
  );
}
