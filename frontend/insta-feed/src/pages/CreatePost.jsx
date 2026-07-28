import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";

const CreatePost = () => {
  const navigate = useNavigate();
  const [caption, setCaption] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  // Handle image file change and create local preview URL
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        setError("Image size should be less than 5MB");
        return;
      }
      setImageFile(file);
      setError(null);

      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  // Submit post to the backend
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!imageFile) {
      setError("Please select an image to upload");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append("caption", caption);
      formData.append("image", imageFile);

      const response = await fetch("http://localhost:3000/create-post", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || `HTTP error! Status: ${response.status}`);
      }

      await response.json();
      setSuccess(true);
      
      // Delay navigation slightly so user sees the success state
      setTimeout(() => {
        navigate("/feed");
      }, 1500);
    } catch (err) {
      console.error("Error uploading post:", err);
      setError(err.message || "Failed to create post. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="create-post-section">
      <div className="create-post-card">
        {/* Back Link */}
        <div style={{ marginBottom: "1.5rem", display: "flex", justifyContent: "flex-start" }}>
          <Link to="/feed" style={{ color: "var(--accent-color)", textDecoration: "none", fontSize: "0.9rem", display: "flex", alignItems: "center", gap: "0.4rem", fontWeight: "600" }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="19" y1="12" x2="5" y2="12"></line>
              <polyline points="12 19 5 12 12 5"></polyline>
            </svg>
            Back to Feed
          </Link>
        </div>

        <h1>Create Post</h1>
        <p style={{ color: "#8f9cae", textAlign: "center", marginBottom: "2rem", fontSize: "0.95rem" }}>
          Share your beautiful moment with the community
        </p>

        {error && (
          <div style={{ background: "rgba(255, 59, 48, 0.1)", border: "1px solid var(--error-color)", color: "var(--error-color)", padding: "0.8rem", borderRadius: "10px", marginBottom: "1.5rem", fontSize: "0.9rem" }}>
            {error}
          </div>
        )}

        {success && (
          <div style={{ background: "rgba(102, 252, 241, 0.1)", border: "1px solid var(--accent-color)", color: "var(--accent-color)", padding: "0.8rem", borderRadius: "10px", marginBottom: "1.5rem", fontSize: "0.9rem", textAlign: "center", fontWeight: "600" }}>
            ✨ Post created successfully! Redirecting...
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group file-group">
            <label htmlFor="image" className="file-label" style={{ padding: imagePreview ? "0.5rem" : "2.5rem 1.5rem" }}>
              {imagePreview ? (
                <div style={{ width: "100%", position: "relative" }}>
                  <img
                    src={imagePreview}
                    alt="Preview"
                    style={{ width: "100%", maxHeight: "250px", borderRadius: "12px", objectFit: "cover", display: "block" }}
                  />
                  <div style={{ marginTop: "0.8rem", color: "var(--accent-color)", fontSize: "0.85rem", fontWeight: "600" }}>
                    Change Image
                  </div>
                </div>
              ) : (
                <>
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--accent-color)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginBottom: "0.5rem", filter: "drop-shadow(0 0 4px rgba(102, 252, 241, 0.3))" }}>
                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                    <circle cx="8.5" cy="8.5" r="1.5"></circle>
                    <polyline points="21 15 16 10 5 21"></polyline>
                  </svg>
                  <span>Choose an image</span>
                  <span style={{ fontSize: "0.75rem", color: "#5f6e80", marginTop: "0.25rem" }}>Supports JPEG, PNG (Max 5MB)</span>
                </>
              )}
              <input
                type="file"
                id="image"
                name="image"
                accept="image/*"
                onChange={handleImageChange}
                disabled={loading || success}
              />
            </label>
          </div>

          <div className="form-group">
            <label htmlFor="caption">Caption</label>
            <textarea
              name="caption"
              id="caption"
              placeholder="Write a caption..."
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              disabled={loading || success}
            ></textarea>
          </div>

          <button
            type="submit"
            className="create-post-btn"
            disabled={loading || success}
            style={{ opacity: loading || success ? 0.7 : 1 }}
          >
            {loading ? "Uploading Post..." : "Create Post"}
          </button>
        </form>
      </div>
    </section>
  );
};

export default CreatePost;