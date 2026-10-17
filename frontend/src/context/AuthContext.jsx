import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext(null);

function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser =
      localStorage.getItem("erpUser") ||
      sessionStorage.getItem("erpUser");

    const storedToken =
      localStorage.getItem("erpToken") ||
      sessionStorage.getItem("erpToken");

    if (storedUser && storedToken) {
      try {
        setUser(JSON.parse(storedUser));
        setToken(storedToken);
      } catch {
        localStorage.removeItem("erpUser");
        localStorage.removeItem("erpToken");

        sessionStorage.removeItem("erpUser");
        sessionStorage.removeItem("erpToken");
      }
    }

    setLoading(false);
  }, []);

  const login = (userData, authToken, rememberMe = false) => {
    setUser(userData);
    setToken(authToken);

    const storage = rememberMe
      ? localStorage
      : sessionStorage;

    storage.setItem("erpUser", JSON.stringify(userData));
    storage.setItem("erpToken", authToken);
  };

  const logout = () => {
    setUser(null);
    setToken(null);

    localStorage.removeItem("erpUser");
    localStorage.removeItem("erpToken");

    sessionStorage.removeItem("erpUser");
    sessionStorage.removeItem("erpToken");
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        login,
        logout,
        isAuthenticated: !!user && !!token,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}

export default AuthProvider;