import { useState } from "react";
import api from "../services/api";

export default function useAuthentication() {
    const [userName, setUserName] = useState(localStorage.getItem("savedUser") || "");
    const [password, setPassword] = useState("");
    const [email, setEmail] = useState("");

    const handleUsername = (e) => {
        setUserName(e.target.value);
    };
    const handlePassword = (e) => {
        setPassword(e.target.value);
    };
    const handleEmail = (e) => {
        setEmail(e.target.value);
    };

    const login = async () => {
    try {
        const result = await api.post("/user/login", { userName, password });
        if (result.data.success) {
            localStorage.setItem("token", result.data.token);
            localStorage.setItem("savedUser",userName);
            setPassword("");        
            return { success: true };
        }
    } catch (err) {
        return { success: false, error: err.message };
    }
};

    const signup = async () => {
        try {
            const result = await api.post("/user/signup", { userName, email, password });
            return { success: result.data.success, error: null };
        } catch (err) {
            return { success: false, error: err.response?.data?.message || "Signup failed" };
        }
    };
    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("savedUser");
        setUserName("");
        setPassword("");
        setEmail("");
    }
    return {
        userName,
        password,
        email,
        handleUsername,
        handleEmail,
        handlePassword,
        login,
        signup,
        logout
    };
}