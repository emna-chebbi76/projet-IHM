import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/layout/Navbar'
import publicationApi from '../api/publicationApi'
import categoryApi from '../api/categoryApi'
import '../styles/create-post.css'

function CreatePost() {
  const [titre, setTitre] = useState('')
  const [contenu, setContenu] = useState('')
  const [categorie, setCategorie] = useState('')
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    fetchCategories()
  }, [])

  const fetchCategories = async () => {
    try {
      const response = await categoryApi.getAllCategories()
      
      // Safe parsing: handle multiple response shapes
      let parsedData = []
      
      if (Array.isArray(response.data)) {
        // Direct array response
        parsedData = response.data
      } else if (Array.isArray(response.data.data)) {
        // Nested in .data.data
        parsedData = response.data.data
      } else if (Array.isArray(response.data.data?.categories)) {
        // Nested in .data.data.categories
        parsedData = response.data.data.categories
      } else if (response.data.data && typeof response.data.data === 'object' && !Array.isArray(response.data.data)) {
        // Check if it's an object with a categories property
        parsedData = response.data.data.categories || []
      }
      
      setCategories(Array.isArray(parsedData) ? parsedData : [])
    } catch (err) {
      console.error('Failed to fetch categories:', err)
      setCategories([])
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (!titre.trim() || !contenu.trim()) {
      setError('Title and content are required')
      return
    }

    setLoading(true)

    try {
      const payload = {
        titre,
        contenu,
        ...(categorie && { categorie }),
      }

      await publicationApi.createPublication(payload)
      navigate('/')
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create publication')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <Navbar />
      <div className='create-post-container'>
        <div className='create-post-card'>
          <h2>Create New Post</h2>

          {error && <div className='error-message'>{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className='form-group'>
              <label htmlFor='titre'>Title</label>
              <input
                id='titre'
                type='text'
                value={titre}
                onChange={(e) => setTitre(e.target.value)}
                placeholder='Enter post title'
                required
              />
            </div>

            <div className='form-group'>
              <label htmlFor='contenu'>Content</label>
              <textarea
                id='contenu'
                value={contenu}
                onChange={(e) => setContenu(e.target.value)}
                placeholder='Enter post content'
                rows={8}
                required
              />
            </div>

            <div className='form-group'>
              <label htmlFor='categorie'>Category (Optional)</label>
              <select
                id='categorie'
                value={categorie}
                onChange={(e) => setCategorie(e.target.value)}
              >
                <option value=''>Select a category</option>
                {Array.isArray(categories) && categories.map((cat) => (
                  <option key={cat._id} value={cat._id}>
                    {cat.nom}
                  </option>
                ))}
              </select>
            </div>

            <button type='submit' disabled={loading} className='btn-primary'>
              {loading ? 'Creating...' : 'Create Post'}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default CreatePost
