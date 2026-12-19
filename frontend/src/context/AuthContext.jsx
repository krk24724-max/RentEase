// Import createContext and useState
import { createContext, useState, useEffect } from "react";

// Import API Instance
import API from "../services/api";

// Create Authentication Context
const AuthContext = createContext();

// Create Authenticato Provider
function AuthProvider({ children }) {
  // Store Logged-in User
  const [user, setUser] = useState(null);

  // Store Authentication Loading Status
  const [loading, setLoading] = useState(() =>
    Boolean(localStorage.getItem("token")),
  );

  // Check Login Status When App Loads
  useEffect(() => {
    // Get Saved JWT Token
    const token = localStorage.getItem("token");

    // Check If Token Exists
    if (token) {
      // Fetch Logged-in User Information
      async function fetchUser() {
        try {
          const response = await API.get("/auth/profile");

          // Store User Information
          setUser(response.data.user);
        } catch {
          // Remove Invalid Token
          localStorage.removeItem("token");

          // Clear User Information
          setUser(null);

          console.log("Session Expired");
        } finally {
          // Stop Loading
          setLoading(false);
        }
      }
      // Call Fetch User Function
      fetchUser();
    }
  }, []);

  // Return Context Provider
  return (
    <AuthContext.Provider value={{ user, setUser, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

// Export AuthContext and AuthProvider
// eslint-disable-next-line react-refresh/only-export-components
export { AuthContext, AuthProvider };
