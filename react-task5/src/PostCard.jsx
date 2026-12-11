import React, { useState } from "react";

export default function PostCard({ username, profileImage, postImage, caption }) {
  const [isLiked, setIsLiked] = useState(false);

  const toggleLike = () => {
    setIsLiked((liked) => !liked);
  };

  return (
    <article className="post-card">
      <header className="post-header">
        <div className="post-profile">
          <img
            className="profile-image"
            src={profileImage}
            alt={`${username} profile`}
          />
          <div className="profile-text">
            <strong>Rana</strong>
            <span>Somewhere Beautiful</span>
          </div>
        </div>
        <button className="more-button" aria-label="More options">•••</button>
      </header>

      <div className="post-image-wrapper" onDoubleClick={toggleLike}>
        <img className="post-image" src={postImage} alt={caption} />
      </div>

      <div className="post-actions">
        <div className="action-left">
          <button
            className={`action-button like-button ${isLiked ? "liked" : ""}`}
            onClick={toggleLike}
            aria-label={isLiked ? "Unlike post" : "Like post"}
          >
            <span aria-hidden="true">{isLiked ? "❤️" : "🤍"}</span>
          </button>
          <button className="action-button" aria-label="Comment">💬</button>
          <button className="action-button send-button" aria-label="Share">➤</button>
        </div>
        <button className="action-button bookmark-button" aria-label="Save post">🔖</button>
      </div>

      <div className="post-details">
        <p className="like-status">
          {isLiked ? "You liked this post" : "Liked by friends and others"}
        </p>
        <p className="caption"><strong>{username}</strong> {caption}</p>
        <button className="comments-button">View all 24 comments</button>
        <span className="post-time">JUST NOW</span>
      </div>
    </article>
  );
}
