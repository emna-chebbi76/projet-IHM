import { useState, useEffect } from 'react'
import Navbar from '../components/layout/Navbar'
import notificationApi from '../api/notificationApi'
import '../styles/notifications.css'

function Notifications() {
  const [notifications, setNotifications] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchNotifications()
  }, [])

  const fetchNotifications = async () => {
    setLoading(true)
    setError('')
    try {
      const response = await notificationApi.getNotifications(1, 20)

      // Safe parsing
      let parsedNotifications = []

      if (Array.isArray(response.data)) {
        parsedNotifications = response.data
      } else if (Array.isArray(response.data.data)) {
        parsedNotifications = response.data.data
      } else if (Array.isArray(response.data.data?.notifications)) {
        parsedNotifications = response.data.data.notifications
      }

      setNotifications(Array.isArray(parsedNotifications) ? parsedNotifications : [])
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch notifications')
      setNotifications([])
    } finally {
      setLoading(false)
    }
  }

  const handleMarkAsRead = async (notificationId) => {
    try {
      await notificationApi.markAsRead(notificationId)
      fetchNotifications()
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to mark as read')
    }
  }

  const handleDelete = async (notificationId) => {
    try {
      await notificationApi.deleteNotification(notificationId)
      fetchNotifications()
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete notification')
    }
  }

  const handleMarkAllAsRead = async () => {
    try {
      await notificationApi.markAllAsRead()
      fetchNotifications()
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to mark all as read')
    }
  }

  const handleDeleteAll = async () => {
    if (window.confirm('Are you sure you want to delete all notifications?')) {
      try {
        await notificationApi.deleteAllNotifications()
        fetchNotifications()
      } catch (err) {
        alert(err.response?.data?.message || 'Failed to delete all notifications')
      }
    }
  }

  return (
    <div>
      <Navbar />
      <div className='notifications-page'>
        <div className='notifications-container'>
          <div className='notifications-header'>
            <h1>Notifications</h1>
            {notifications.length > 0 && (
              <div className='notification-actions'>
                <button onClick={handleMarkAllAsRead} className='btn-action-sm'>
                  Mark All Read
                </button>
                <button onClick={handleDeleteAll} className='btn-action-sm danger'>
                  Clear All
                </button>
              </div>
            )}
          </div>

          {error && <div className='error-message'>{error}</div>}

          {loading ? (
            <p>Loading notifications...</p>
          ) : notifications.length === 0 ? (
            <div className='empty-state'>
              <p>No notifications yet.</p>
            </div>
          ) : (
            <div className='notifications-list'>
              {notifications.map((notification) => (
                <div
                  key={notification._id}
                  className={`notification-item ${notification.read ? 'read' : 'unread'}`}
                >
                  <div className='notification-content'>
                    <h3>{notification.titre || notification.title || 'Notification'}</h3>
                    <p>{notification.message || notification.description || 'N/A'}</p>
                    {notification.createdAt && (
                      <span className='notification-date'>
                        {new Date(notification.createdAt).toLocaleDateString()}
                      </span>
                    )}
                  </div>

                  <div className='notification-actions-item'>
                    {!notification.read && (
                      <button
                        onClick={() => handleMarkAsRead(notification._id)}
                        className='btn-read'
                      >
                        Mark Read
                      </button>
                    )}
                    <button
                      onClick={() => handleDelete(notification._id)}
                      className='btn-delete'
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Notifications
