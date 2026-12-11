import { useEffect, useState } from "react";
import { getProfile, updateProfile } from "../services/api";
import "./Profile.css";

function Profile() {
    const [user, setUser] = useState(null);
    const [name, setName] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const data = await getProfile();
                setUser(data.user);
                setName(data.user.name);
            } catch (error) {
                console.log(error);
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const data = await updateProfile({ name });

            setUser(data.user);
            localStorage.setItem("user", JSON.stringify(data.user));
            setMessage("Profile updated successfully!");
        } catch (error) {
            setMessage("Unable to update profile!");
        }
    };

    if (loading) return <h2>Loading Profile...</h2>;
    if (!user) return <h2>Unable to load profile!</h2>;

    return (
        <div className="profile">
            <h1>My Profile</h1>

            <form onSubmit={handleSubmit}>
                <label>Name</label>
                <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />

                <label>Email</label>
                <input value={user.email} disabled />

                <p>Role: {user.role}</p>

                <button type="submit">Update Profile</button>
            </form>

            <p>{message}</p>
        </div>
    );
}

export default Profile;