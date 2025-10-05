import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [token, setToken] = useState(null);
    const [user, setUser] = useState(null);

    useEffect(() => {
        const token = localStorage.getItem("token");
        
        if (token) {
            setToken({ token });
            setUser({ user });
        }
    }, []);


    const login = (token, user) => {
        localStorage.setItem("token", token)
        console.log("User token saved successfully to localstorage");
        setUser({ token });
        setUser({ user });
    }

    const logout = () => {
        localStorage.removeItem("token");
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    )
};

export const useAuth = () => useContext(AuthContext);