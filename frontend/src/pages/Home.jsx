import { useState, useEffect } from 'react'
import Navbar from '../components/layout/Navbar'
import PostCard from '../components/PostCard'
import publicationApi from '../api/publicationApi'
import reportApi from '../api/reportApi'
import '../styles/home.css'

function Home() {
  const [publications, setPublications] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchPublications()
  }, [])

  const fetchPublications = async () => {
    setLoading(true)
    setError('')
    try {
      const response = await publicationApi.getAllPublications(1, 20)
      
      // Safe parsing: handle multiple response shapes
      let parsedData = []
      
      if (Array.isArray(response.data)) {
        // Direct array response
        parsedData = response.data
      } else if (Array.isArray(response.data.data)) {
        // Nested in .data.data
        parsedData = response.data.data
      } else if (Array.isArray(response.data.data?.publications)) {
        // Nested in .data.data.publications
        parsedData = response.data.data.publications
      } else if (response.data.data && typeof response.data.data === 'object' && !Array.isArray(response.data.data)) {
        // Check if it's an object with a publications property
        parsedData = response.data.data.publications || []
      }
      
      setPublications(Array.isArray(parsedData) ? parsedData : [])
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch publications')
      setPublications([])
    } finally {
      setLoading(false)
    }
  }

  const handleLike = async (publicationId) => {
    try {
      await publicationApi.likePublication(publicationId)
      // Refresh publications
      fetchPublications()
    } catch (err) {
      console.error('Failed to like publication:', err)
    }
  }

  const handleUnlike = async (publicationId) => {
    try {
      await publicationApi.unlikePublication(publicationId)
      fetchPublications()
    } catch (err) {
      console.error('Failed to unlike publication:', err)
    }
  }

  const handleShare = async (publicationId) => {
    try {
      await publicationApi.sharePublication(publicationId)
      fetchPublications()
    } catch (err) {
      console.error('Failed to share publication:', err)
    }
  }

  const handleReport = async (publicationId, reason) => {
    try {
      const payload = {
        publication: publicationId,
        raison: reason,
      }
      await reportApi.reportPublication(payload)
      alert('Publication reported successfully')
      fetchPublications()
    } catch (err) {
      console.error('Failed to report publication:', err)
    }
  }

  return (
    <div>
      <Navbar />
      <div className='home-page'>
        <div className='publications-container'>
          <h2>Publications Feed</h2>

          {error && <div className='error-message'>{error}</div>}

          {loading ? (
            <p>Loading publications...</p>
          ) : !Array.isArray(publications) || publications.length === 0 ? (
            <p>No publications yet. Be the first to create one!</p>
          ) : (
            <div className='posts-list'>
              {publications.map((post) => (
                <PostCard
                  key={post._id}
                  post={post}
                  onLike={handleLike}
                  onUnlike={handleUnlike}
                  onShare={handleShare}
                  onReport={handleReport}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Home
