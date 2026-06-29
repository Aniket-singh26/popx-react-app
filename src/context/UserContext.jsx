import { createContext, useContext, useState } from "react";

const UserContext = createContext(null);

const DEFAULT_USER = {
  fullName: "",
  phone: "",
  email: "",
  password: "",
  company: "",
  isAgency: "yes",
};

export function UserProvider({ children }) {
  const [user, setUser] = useState(DEFAULT_USER);

  const saveUser = (data) => setUser((prev) => ({ ...prev, ...data }));

  return (
    <UserContext.Provider value={{ user, saveUser }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const ctx = useContext(UserContext);
  if (!ctx) throw new Error("useUser must be used inside a UserProvider");
  return ctx;
}
