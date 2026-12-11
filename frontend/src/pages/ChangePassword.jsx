import { useState } from "react";
import { changePassword } from "../services/api";
import "./ChangePassword.css";

function ChangePassword() {

    const [formData, setFormData] = useState({
        currentPassword: "",
        newPassword: "",
        confirmPassword: ""
    });

    const [message, setMessage] = useState("");

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (formData.newPassword !== formData.confirmPassword) {
            setMessage("New passwords do not match!");
            return;
        }

        try {
            const data = await changePassword({
                currentPassword: formData.currentPassword,
                newPassword: formData.newPassword
            });

            setMessage(data.message);

            setFormData({
                currentPassword: "",
                newPassword: "",
                confirmPassword: ""
            });

        } catch (error) {
            setMessage(
                error.response?.data?.message || "Something went wrong!"
            );
        }
    };

    return (
        <div className="change-password">
            <h1>Change Password</h1>

            <form onSubmit={handleSubmit}>
                <input
                    type="password"
                    name="currentPassword"
                    placeholder="Current Password"
                    value={formData.currentPassword}
                    onChange={handleChange}
                    required
                />

                <input
                    type="password"
                    name="newPassword"
                    placeholder="New Password"
                    value={formData.newPassword}
                    onChange={handleChange}
                    required
                    minLength={8}
                />

                <input
                    type="password"
                    name="confirmPassword"
                    placeholder="Confirm New Password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    required
                />

                <button type="submit">Update Password</button>
            </form>

            <p>{message}</p>
        </div>
    );
}

export default ChangePassword;