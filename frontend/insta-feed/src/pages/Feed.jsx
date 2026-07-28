import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const Feed = () => {
  const navigate = useNavigate();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [toast, setToast] = useState(null);
  const [activeMenuId, setActiveMenuId] = useState(null);

  // Interaction states (persisted in localStorage)
  const [likes, setLikes] = useState(() => {
    const saved = localStorage.getItem("instafeed_likes");
    return saved ? JSON.parse(saved) : {};
  });
  const [comments, setComments] = useState(() => {
    const saved = localStorage.getItem("instafeed_comments");
    return saved ? JSON.parse(saved) : {};
  });
  const [bookmarks, setBookmarks] = useState(() => {
    const saved = localStorage.getItem("instafeed_bookmarks");
    return saved ? JSON.parse(saved) : {};
  });

  // Simulated active user
  const activeUser = {
    username: "ram_krishna",
    fullName: "Ram Krishna Patra",
    avatar: "RK",
  };

  // Sync interactions to localStorage
  useEffect(() => {
    localStorage.setItem("instafeed_likes", JSON.stringify(likes));
  }, [likes]);

  useEffect(() => {
    localStorage.setItem("instafeed_comments", JSON.stringify(comments));
  }, [comments]);

  useEffect(() => {
    localStorage.setItem("instafeed_bookmarks", JSON.stringify(bookmarks));
  }, [bookmarks]);

  // Fetch posts from API
  const fetchPosts = async () => {
    setLoading(true);
    try {
      const response = await axios.get("http://localhost:3000/posts");
      setPosts(response.data.posts || []);
    } catch (err) {
      console.warn("Failed to fetch from backend API. Falling back to mock data.", err);
      // Fallback mock data in case backend server is offline
      const mockPosts = [
        {
          _id: "mock-1",
          caption: "Chasing sunsets in the digital wilderness 🌅💻 #cyberpunk #aesthetic",
          image: "https://images.unsplash.com/photo-1515238152791-8216bfdf89a7?auto=format&fit=crop&w=800&q=80",
          createdAt: new Date().toISOString(),
        },
        {
          _id: "mock-2",
          caption: "Late night coding session with the perfect glassmorphic vibes. Coffee, code, repeat! ☕✨",
          image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80",
          createdAt: new Date(Date.now() - 3600000 * 3).toISOString(),
        },
        {
          _id: "mock-3",
          caption: "Exploring the intersections of design, technology, and art. Nature meets neon.",
          image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
          createdAt: new Date(Date.now() - 3600000 * 24).toISOString(),
        }
      ];
      setPosts(mockPosts);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  // Close menu when clicking outside
  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (activeMenuId && !e.target.closest(".post-menu-container")) {
        setActiveMenuId(null);
      }
    };
    document.addEventListener("click", handleOutsideClick);
    return () => document.removeEventListener("click", handleOutsideClick);
  }, [activeMenuId]);

  // Delete post
  const handleDeletePost = async (postId) => {
    try {
      await axios.delete(`http://localhost:3000/posts/${postId}`);
      setPosts((prev) => prev.filter((post) => post._id !== postId));
      showToast("Post deleted successfully! 🗑️");
    } catch (err) {
      console.warn("Failed to delete post from backend. Removing locally.", err);
      // Fallback: update local state if backend request fails/offline
      setPosts((prev) => prev.filter((post) => post._id !== postId));
      showToast("Post removed locally.");
    } finally {
      setActiveMenuId(null);
    }
  };

  // Show a floating toast message
  const showToast = (message) => {
    setToast(message);
    setTimeout(() => {
      setToast(null);
    }, 2500);
  };

  // Like a post
  const handleLike = (postId) => {
    setLikes((prev) => ({
      ...prev,
      [postId]: !prev[postId],
    }));
  };

  // Bookmark a post
  const handleBookmark = (postId) => {
    setBookmarks((prev) => ({
      ...prev,
      [postId]: !prev[postId],
    }));
    showToast(bookmarks[postId] ? "Removed from bookmarks" : "Saved to bookmarks");
  };

  // Share a post (copy link)
  const handleShare = (postId, caption) => {
    const postUrl = `${window.location.origin}/post/${postId}`;
    navigator.clipboard.writeText(postUrl)
      .then(() => {
        showToast("Link copied to clipboard! 🔗");
      })
      .catch(() => {
        // Fallback if clipboard API is blocked
        showToast("Post link ready: " + caption.substring(0, 15) + "...");
      });
  };

  // Add comment to post
  const handleAddComment = (postId, text) => {
    if (!text.trim()) return;
    const postComments = comments[postId] || [];
    const newComment = {
      id: `comment-${Date.now()}`,
      username: activeUser.username,
      text: text,
      timestamp: new Date().toISOString(),
    };
    setComments((prev) => ({
      ...prev,
      [postId]: [...postComments, newComment],
    }));
  };

  // Filter posts based on search query
  const filteredPosts = posts.filter((post) => {
    const captionText = post.caption || "";
    return captionText.toLowerCase().includes(searchQuery.toLowerCase());
  });

  // Suggestions for Sidebar
  const suggestions = [
    { username: "react_developer", name: "Dan Abramov", avatar: "RD" },
    { username: "neon_designer", name: "Sarah Connor", avatar: "ND" },
    { username: "vite_speed", name: "Evan You", avatar: "VS" },
  ];

  return (
    <div className="feed-layout-wrapper">
      {/* Toast Notification */}
      {toast && <div className="feed-toast">{toast}</div>}

      {/* Sleek Top Navigation Bar */}
      <nav className="feed-navbar">
        <div className="feed-nav-container">
          <Link to="/feed" className="feed-logo">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="feed-logo-icon">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
            </svg>
            <span>InstaFeed</span>
          </Link>

          <div className="feed-search-bar">
            <svg className="search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
            <input
              type="text"
              placeholder="Search captions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {searchQuery && (
              <button className="clear-search" onClick={() => setSearchQuery("")}>&times;</button>
            )}
          </div>

          <div className="feed-nav-actions">
            <Link to="/CreatePost" className="nav-btn create-btn-nav" title="Create Post">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="12" y1="5" x2="12" y2="19"></line>
                <line x1="5" y1="12" x2="19" y2="12"></line>
              </svg>
              <span className="create-txt">Create</span>
            </Link>

            <div className="user-profile-badge" title="Logged in user">
              <span className="avatar-initials">{activeUser.avatar}</span>
            </div>

            <button 
              className="logout-nav-btn" 
              onClick={() => {
                showToast("Logged out successfully");
                setTimeout(() => navigate("/login"), 1000);
              }}
              title="Logout"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
                <polyline points="16 17 21 12 16 7"></polyline>
                <line x1="21" y1="12" x2="9" y2="12"></line>
              </svg>
            </button>
          </div>
        </div>
      </nav>

      {/* Main Feed Container */}
      <main className="feed-container">
        <div className="feed-main-content">
          {loading ? (
            /* Loading skeletons */
            Array.from({ length: 2 }).map((_, i) => (
              <div key={i} className="post-card skeleton-card">
                <div className="post-header">
                  <div className="skeleton skeleton-avatar"></div>
                  <div className="skeleton-details">
                    <div className="skeleton skeleton-text short"></div>
                    <div className="skeleton skeleton-text shorter"></div>
                  </div>
                </div>
                <div className="skeleton skeleton-image"></div>
                <div className="post-content">
                  <div className="skeleton skeleton-text"></div>
                  <div className="skeleton skeleton-text"></div>
                </div>
              </div>
            ))
          ) : filteredPosts.length === 0 ? (
            <div className="empty-feed">
              <div className="empty-feed-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </div>
              <h3>No posts found</h3>
              <p>
                {searchQuery
                  ? "We couldn't find any posts matching your search query. Try another keyword!"
                  : "Be the first to share a memory with the world!"}
              </p>
              {!searchQuery && (
                <Link to="/CreatePost" className="create-post-btn-empty">
                  Create First Post
                </Link>
              )}
            </div>
          ) : (
            filteredPosts.map((post, index) => {
              const isLiked = !!likes[post._id];
              const isSaved = !!bookmarks[post._id];
              const postComments = comments[post._id] || [];
              
              // Generate mock initial values based on post ID/Index
              const baseLikes = (post._id.charCodeAt(post._id.length - 1) || 5) * 3 + index;
              const displayLikes = baseLikes + (isLiked ? 1 : 0);

              // Extracting username from post or assigning elegant pseudonyms
              const postAuthor = {
                username: index === 0 ? "creative_explorer" : index === 1 ? "nature_lover" : "visuals_guru",
                location: index === 0 ? "Silicon Valley" : index === 1 ? "Swiss Alps" : "Tokyo, Japan",
                initials: index === 0 ? "CE" : index === 1 ? "NL" : "VG"
              };

              return (
                <article key={post._id} className="post-card">
                  {/* Post Header */}
                  <div className="post-header">
                    <div className="post-author-avatar" data-initials={postAuthor.initials}>
                      {postAuthor.initials}
                    </div>
                    <div className="post-author-info">
                      <span className="post-author-name">{postAuthor.username}</span>
                      <span className="post-author-meta">{postAuthor.location} &bull; Active</span>
                    </div>
                    <div className="post-menu-container">
                      <button 
                        className="post-more-btn" 
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveMenuId(activeMenuId === post._id ? null : post._id);
                        }}
                        aria-label="Options"
                      >
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <circle cx="12" cy="12" r="1"></circle>
                          <circle cx="19" cy="12" r="1"></circle>
                          <circle cx="5" cy="12" r="1"></circle>
                        </svg>
                      </button>

                      {activeMenuId === post._id && (
                        <div className="post-options-dropdown">
                          <button 
                            className="post-options-item delete-item" 
                            onClick={() => handleDeletePost(post._id)}
                          >
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ marginRight: "6px" }}>
                              <polyline points="3 6 5 6 21 6"></polyline>
                              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                              <line x1="10" y1="11" x2="10" y2="17"></line>
                              <line x1="14" y1="11" x2="14" y2="17"></line>
                            </svg>
                            Delete Post
                          </button>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Post Image */}
                  <div className="post-image-container">
                    <img 
                      src={post.image} 
                      alt={post.caption || "Instagram Post"} 
                      className="post-image"
                      loading="lazy"
                    />
                  </div>

                  {/* Post Actions */}
                  <div className="post-actions-panel">
                    <div className="left-actions">
                      <button 
                        className={`action-btn-feed like-btn-feed ${isLiked ? "active-like" : ""}`}
                        onClick={() => handleLike(post._id)}
                        aria-label={isLiked ? "Unlike post" : "Like post"}
                      >
                        <svg 
                          width="24" 
                          height="24" 
                          viewBox="0 0 24 24" 
                          fill={isLiked ? "currentColor" : "none"} 
                          stroke="currentColor" 
                          strokeWidth="2"
                        >
                          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                        </svg>
                      </button>
                      
                      <button 
                        className="action-btn-feed"
                        onClick={() => {
                          const inputField = document.getElementById(`comment-input-${post._id}`);
                          if (inputField) inputField.focus();
                        }}
                        aria-label="Comment on post"
                      >
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
                        </svg>
                      </button>

                      <button 
                        className="action-btn-feed"
                        onClick={() => handleShare(post._id, post.caption)}
                        aria-label="Share post"
                      >
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <line x1="22" y1="2" x2="11" y2="13"></line>
                          <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                        </svg>
                      </button>
                    </div>

                    <button 
                      className={`action-btn-feed bookmark-btn-feed ${isSaved ? "active-save" : ""}`}
                      onClick={() => handleBookmark(post._id)}
                      aria-label={isSaved ? "Unsave post" : "Save post"}
                    >
                      <svg 
                        width="24" 
                        height="24" 
                        viewBox="0 0 24 24" 
                        fill={isSaved ? "currentColor" : "none"} 
                        stroke="currentColor" 
                        strokeWidth="2"
                      >
                        <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
                      </svg>
                    </button>
                  </div>

                  {/* Post Content details */}
                  <div className="post-details-section">
                    <span className="likes-count">{displayLikes.toLocaleString()} likes</span>
                    
                    <div className="post-caption-wrap">
                      <span className="post-caption-author">{postAuthor.username}</span>
                      <span className="post-caption-text">{post.caption}</span>
                    </div>

                    {/* Comments Render */}
                    {postComments.length > 0 && (
                      <div className="post-comments-list">
                        {postComments.map((comment) => (
                          <div key={comment.id} className="post-comment-item">
                            <span className="comment-user">{comment.username}</span>
                            <span className="comment-text">{comment.text}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Add Comment Input Form */}
                    <form 
                      className="post-comment-form"
                      onSubmit={(e) => {
                        e.preventDefault();
                        const formData = new FormData(e.currentTarget);
                        const text = formData.get("commentText");
                        if (text) {
                          handleAddComment(post._id, text.toString());
                          e.currentTarget.reset();
                        }
                      }}
                    >
                      <input
                        id={`comment-input-${post._id}`}
                        name="commentText"
                        type="text"
                        placeholder="Add a comment..."
                        autoComplete="off"
                        className="comment-field-input"
                      />
                      <button type="submit" className="comment-submit-btn">Post</button>
                    </form>
                  </div>
                </article>
              );
            })
          )}
        </div>

        {/* Sidebar suggestions - visible on Desktop */}
        <aside className="feed-sidebar">
          {/* User Badge */}
          <div className="sidebar-profile-card">
            <div className="user-profile-badge large-badge">
              <span className="avatar-initials">{activeUser.avatar}</span>
            </div>
            <div className="sidebar-user-details">
              <span className="sidebar-username">{activeUser.username}</span>
              <span className="sidebar-fullname">{activeUser.fullName}</span>
            </div>
            <button className="switch-acc-btn" onClick={() => showToast("Switching accounts coming soon!")}>Switch</button>
          </div>

          {/* Suggestions header */}
          <div className="suggestions-header">
            <span>Suggestions for you</span>
            <button className="see-all-btn" onClick={() => showToast("Suggestions index loaded")}>See All</button>
          </div>

          {/* Suggestions list */}
          <div className="suggestions-list">
            {suggestions.map((user) => (
              <div key={user.username} className="suggestion-item">
                <div className="user-profile-badge small-badge">
                  <span className="avatar-initials">{user.avatar}</span>
                </div>
                <div className="suggestion-user-info">
                  <span className="suggestion-username">{user.username}</span>
                  <span className="suggestion-subtitle">{user.name} &bull; Follows you</span>
                </div>
                <button 
                  className="follow-action-btn"
                  onClick={(e) => {
                    const btn = e.currentTarget;
                    if (btn.innerText === "Follow") {
                      btn.innerText = "Following";
                      btn.classList.add("following");
                    } else {
                      btn.innerText = "Follow";
                      btn.classList.remove("following");
                    }
                  }}
                >
                  Follow
                </button>
              </div>
            ))}
          </div>

          {/* Sidebar aesthetic footer */}
          <footer className="sidebar-footer">
            <p>About &bull; Help &bull; Press &bull; API &bull; Jobs &bull; Privacy &bull; Terms</p>
            <p className="copyright-text">&copy; 2026 INSTAFEED BY RAM</p>
          </footer>
        </aside>
      </main>
    </div>
  );
};

export default Feed;