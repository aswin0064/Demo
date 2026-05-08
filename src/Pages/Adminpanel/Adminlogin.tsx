import { useState } from "react";
import { Button } from "../../Components/Button";
import { Input } from "../../Components/Input"
import "../../Components/Styles/Adminpanel/Adminlogin.scss";
import { Eye, EyeOff } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Adminlogin = () => {
    const[formData, setFormData] = useState({
        username: "",
        password: ""
    })
    const [errors, setErrors] = useState({ username: "", password: "" });
    const [loginError, setLoginError] = useState("");
    const[showPassword, setShowPassword] = useState(false);
    const navigate = useNavigate();

    const validateForm = () => {
        const newerrors = {username: "", password:""}
        let isValid = true;

        if(!formData.username.trim()) {
            newerrors.username = "Username is required"
            isValid = false;
        }

        if(!formData.password.trim()) {
            newerrors.password = "Password is required"
            isValid = false;
        }

        setErrors(newerrors);
        return isValid;
    }

    const handlesubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault()

        setLoginError("");
        if (!validateForm()) return;

        if(formData.username !== "admin@gmail.com" || formData.password !== "admin@123") {
            setLoginError ("Invalid username or password")
            return;
        }
        navigate("/admindashboard")
    }
    return (
        <section className="adminlogin">
            <div className="adminlogin-box">
                <div className="adminlogin-content">
                    <h2>Admin Login</h2>
                    <p>Admin Portal of VG Nair & Associates</p>
                </div>

                <form className="adminlogin-form" onSubmit={handlesubmit}>
                    <div>
                        <label>Username</label>
                        <Input 
                        type="text"
                        name="username"
                        placeholder="Enter your username"
                        className={`form-input ${errors.username && "form-input--error"}`}
                        value={formData.username}
                        onChange={(e) =>
                            setFormData({ ...formData, username: e.target.value })
                        }
                        />
                        {errors.username && (
                            <span className="error-text">{errors.username}</span>
                        )}
                    </div>

                    <div>
                        <label>Password</label>
                        <div className="input-wrapper">
                            <Input 
                            type={showPassword ? "text" : "password"}
                            name="password"
                            placeholder="Enter your password"
                            className={`form-input ${errors.password ? "form-input--error" : ""}`}
                            value={formData.password}
                            onChange={(e) =>
                            setFormData({ ...formData, password: e.target.value })
                        }
                            />
                            <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="password-toggle"
                            >
                                {showPassword ? <EyeOff /> : <Eye />}
                            </button>
                        </div>
                        {errors.password && (
                            <span className="error-text">{errors.password}</span>
                        )}
                    </div>

                    {loginError && (
                        <p className="login-error-text">{loginError}</p>
                    )}
                    <Button
                    type="submit"
                    variant="primary"
                    className="form-btn"
                    >
                        Login
                    </Button>
                </form>
            </div>
        </section>
    )
}

export default Adminlogin;