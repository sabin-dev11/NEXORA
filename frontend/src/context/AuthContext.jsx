
import {
    createContext,
    useContext,
    useState
} from "react";

import api, { setAuthToken } from "../services/api";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(() => {
        try {
            return JSON.parse(
                sessionStorage.getItem("nexora_user")
            ) || null;
        } catch {
            return null;
        }
    });

    const [loading, setLoading] = useState(false);

    // REGISTER
    const register = async (name, email, password) => {
        setLoading(true);

        try {
            const response = await api.post("/auth/register", {
                name,
                email,
                password
            });

            const { token, user } = response.data;

            setAuthToken(token);
            setUser(user);

            sessionStorage.setItem(
                "nexora_user",
                JSON.stringify(user)
            );

            return user;
        } finally {
            setLoading(false);
        }
    };

    // LOGIN
    const login = async (email, password) => {
        setLoading(true);

        try {
            const response = await api.post("/auth/login", {
                email,
                password
            });

            const { token, user } = response.data;

            setAuthToken(token);
            setUser(user);

            sessionStorage.setItem(
                "nexora_user",
                JSON.stringify(user)
            );

            return user;
        } finally {
            setLoading(false);
        }
    };

    // LOGOUT
    const logout = () => {
        setAuthToken(null);
        sessionStorage.removeItem("nexora_user");
        setUser(null);
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                loading,
                register,
                login,
                logout,
                isAuthenticated: Boolean(user)
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error(
            "useAuth must be used inside AuthProvider"
        );
    }

    return context;
};
