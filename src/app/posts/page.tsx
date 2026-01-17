"use client";

import { useState } from "react";
import axios from "axios";

export default function PostsPage() {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setMessage("");

        try {
            const response = await axios.post("/api/v1/posts", {
                title,
                description,
            });

            setMessage("Post created successfully!");
            setTitle("");
            setDescription("");
            console.log("Created post:", response.data);
        } catch (error: any) {
            setMessage(error.response?.data?.error || "Failed to create post");
            console.error("Error:", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ maxWidth: "600px", margin: "50px auto", padding: "20px" }}>
            <h1>Create a Post</h1>

            <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: "15px" }}>
                    <label htmlFor="title" style={{ display: "block", marginBottom: "5px" }}>
                        Title
                    </label>
                    <input
                        id="title"
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required
                        style={{
                            width: "100%",
                            padding: "8px",
                            fontSize: "16px",
                            border: "1px solid #ccc",
                            borderRadius: "4px",
                        }}
                    />
                </div>

                <div style={{ marginBottom: "15px" }}>
                    <label htmlFor="description" style={{ display: "block", marginBottom: "5px" }}>
                        Description
                    </label>
                    <textarea
                        id="description"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        required
                        rows={5}
                        style={{
                            width: "100%",
                            padding: "8px",
                            fontSize: "16px",
                            border: "1px solid #ccc",
                            borderRadius: "4px",
                        }}
                    />
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    style={{
                        padding: "10px 20px",
                        fontSize: "16px",
                        backgroundColor: loading ? "#ccc" : "#0070f3",
                        color: "white",
                        border: "none",
                        borderRadius: "4px",
                        cursor: loading ? "not-allowed" : "pointer",
                    }}
                >
                    {loading ? "Creating..." : "Create Post"}
                </button>
            </form>

            {message && (
                <div
                    style={{
                        marginTop: "20px",
                        padding: "10px",
                        backgroundColor: message.includes("success") ? "#d4edda" : "#f8d7da",
                        color: message.includes("success") ? "#155724" : "#721c24",
                        borderRadius: "4px",
                    }}
                >
                    {message}
                </div>
            )}
        </div>
    );
}