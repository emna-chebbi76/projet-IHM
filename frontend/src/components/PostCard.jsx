import { useState } from 'react'
import '../styles/post-card.css'

function PostCard({ post, onLike, onUnlike, onShare, onReport }) {
  const [isLiked, setIsLiked] = useState(false)
  const [showReportForm, setShowReportForm] = useState(false)
  const [reportReason, setReportReason] = useState('')

  const handleLikeClick = () => {
    if (isLiked) {
      onUnlike(post._id)
      setIsLiked(false)
    } else {
      onLike(post._id)
      setIsLiked(true)
    }
  }

  const handleShareClick = () => {
    onShare(post._id)
  }

  const handleReportSubmit = () => {
    if (reportReason.trim()) {
      onReport(post._id, reportReason)
      setReportReason('')
      setShowReportForm(false)
    }
  }

  return (
    <div className='post-card'>
      <div className='post-header'>
        <h3>{post.titre}</h3>
        <span className='post-date'>
          {new Date(post.createdAt).toLocaleDateString()}
        </span>
      </div>

      <div className='post-content'>
        <p>{post.contenu}</p>
      </div>

      {(post.categorie || post.categorie?.nom) && (
        <div className='post-category'>
          <span className='category-tag'>
            {post.categorie?.nom || post.categorie || 'Sans catégorie'}
          </span>
        </div>
      )}

      <div className='post-stats'>
        <span>👍 {Array.isArray(post.likes) ? post.likes.length : post.likesCount || 0} Likes</span>
        <span>📤 {post.nombrePartages || post.shares || 0} Shares</span>
      </div>

      <div className='post-actions'>
        <button
          className={`action-btn ${isLiked ? 'liked' : ''}`}
          onClick={handleLikeClick}
        >
          👍 {isLiked ? 'Unlike' : 'Like'}
        </button>
        <button className='action-btn' onClick={handleShareClick}>
          📤 Share
        </button>
        <button
          className='action-btn report-btn'
          onClick={() => setShowReportForm(!showReportForm)}
        >
          🚩 Report
        </button>
      </div>

      {showReportForm && (
        <div className='report-form'>
          <textarea
            value={reportReason}
            onChange={(e) => setReportReason(e.target.value)}
            placeholder='Enter reason for report'
            rows={3}
          />
          <div className='report-actions'>
            <button onClick={handleReportSubmit} className='btn-submit'>
              Submit Report
            </button>
            <button
              onClick={() => setShowReportForm(false)}
              className='btn-cancel'
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default PostCard
