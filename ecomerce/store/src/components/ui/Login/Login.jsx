import { use, useEffect, useState } from "react";
import styles from "./Login.module.css";
import { ToastContainer, toast } from 'react-toastify';
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../../context/authContext";

const Login = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });

    const { login } = useAuth();
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = async (e) => {
        setLoading(true);
        e.preventDefault();
        try {
            const response = await fetch(`http://localhost:5000/auth/login`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
            });
            const data = await response.json();
            console.log(data);
            login(data.token, data.user);
            
            if (response.ok) {
                toast.success("Logged in Successfully");
                setLoading(false);
                navigate("/dashboard");
            } else {
                toast.error(data.message || "Login failed");
                console.log("Faliled");
            }
            setLoading(false);
        } catch (err) {
            setError(err.message || "Failed to login");
            setLoading(false);
        }
    };

    useEffect(() => {

    }, [loading]);


    return (
        <div>
            <form className={styles.form} onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="email">Email</label>
                    <input type="text" name="email" id="email" value={formData.email} onChange={handleChange} />
                </div>
                <div>
                    <label htmlFor="password">Password</label>
                    <input type="password" name="password" id="password" value={formData.password} onChange={handleChange} />
                </div>
                <div>
                    <span>Don't have an account? <Link to="/signup">Sign up</Link></span>
                </div>
                {loading ? <button disabled>Logging in...</button> : <button>Login</button>}
            </form>
            <ToastContainer autoClose={3000} hideProgressBar />
        </div>
    )
}

export default Login;