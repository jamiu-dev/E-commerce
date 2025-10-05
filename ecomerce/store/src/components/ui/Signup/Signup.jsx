import { use, useEffect, useState } from "react";
import styles from "./Signup.module.css";
import { ToastContainer, toast } from 'react-toastify';
import { Link } from "react-router-dom";

const Signup = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
        remember: false
    });
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
        console.log(formData);
    };

    const handleSubmit = async (e) => {
        setLoading(true);
        e.preventDefault();
        try {
            const response = await fetch(`http://localhost:5000/auth/register`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
            });
            const data = await response.json();
            if (response.ok) {
                toast.success("Account created Successfully");
                setLoading(false);
            } else {
                toast.error(data.message || "Sign up failed");

            }
            console.log(data);
            setLoading(false);
        } catch (err) {
            setError(err.message || "Failed to sign up");
            toast.error("Failed to sign up" || error);
            setLoading(false);
        }
    };

    useEffect(() => {
    }, [loading]);


    return (
        <div className="form_container">
            <form className={styles.form} onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="name">Name</label>
                    <input type="text" name="name" id="name" value={formData.name} onChange={handleChange} />
                </div>
                <div>
                    <label htmlFor="email">Email</label>
                    <input type="text" name="email" id="email" value={formData.email} onChange={handleChange} />
                </div>
                <div>
                    <label htmlFor="password">Password</label>
                    <input type="password" name="password" id="password" value={formData.password} onChange={handleChange} />
                </div>
                <div>
                    <label htmlFor="confirm password">Confrim password</label>
                    <input type="password" name="confirmPassword" id="confirmPassword" value={formData.confirmPassword} onChange={handleChange} />
                </div>
                <div>
                    <span>Already have an account? <Link to="/login">Login</Link></span>
                </div>
                {loading ? <button disabled>Creating Account...</button> : <button>Sign up</button>}
            </form>
            <ToastContainer autoClose={3000} hideProgressBar />
        </div>
    )
}

export default Signup;