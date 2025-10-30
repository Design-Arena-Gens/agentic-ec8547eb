import { useState, useEffect } from 'react'
import Head from 'next/head'

export default function Home() {
  const [websites, setWebsites] = useState([])
  const [isAdding, setIsAdding] = useState(false)
  const [newWebsite, setNewWebsite] = useState({ name: '', url: '', image: '', description: '' })
  const [draggedCard, setDraggedCard] = useState(null)

  useEffect(() => {
    const saved = localStorage.getItem('websites')
    if (saved) {
      setWebsites(JSON.parse(saved))
    } else {
      setWebsites([
        {
          id: 1,
          name: 'neal.fun',
          url: 'https://neal.fun',
          image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&h=300&fit=crop',
          description: 'Interactive experiences and visualizations'
        },
        {
          id: 2,
          name: 'Poolside.fm',
          url: 'https://poolside.fm',
          image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop',
          description: 'Chill summer vibes radio'
        }
      ])
    }
  }, [])

  useEffect(() => {
    if (websites.length > 0) {
      localStorage.setItem('websites', JSON.stringify(websites))
    }
  }, [websites])

  const addWebsite = () => {
    if (newWebsite.name && newWebsite.url) {
      const website = {
        ...newWebsite,
        id: Date.now(),
        image: newWebsite.image || `https://images.unsplash.com/photo-${Math.floor(Math.random() * 1000000000000)}?w=400&h=300&fit=crop`
      }
      setWebsites([...websites, website])
      setNewWebsite({ name: '', url: '', image: '', description: '' })
      setIsAdding(false)
    }
  }

  const deleteWebsite = (id) => {
    setWebsites(websites.filter(w => w.id !== id))
  }

  const handleDragStart = (e, index) => {
    setDraggedCard(index)
    e.dataTransfer.effectAllowed = 'move'
  }

  const handleDragOver = (e) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = 'move'
  }

  const handleDrop = (e, dropIndex) => {
    e.preventDefault()
    if (draggedCard === null) return

    const newWebsites = [...websites]
    const [draggedItem] = newWebsites.splice(draggedCard, 1)
    newWebsites.splice(dropIndex, 0, draggedItem)

    setWebsites(newWebsites)
    setDraggedCard(null)
  }

  return (
    <>
      <Head>
        <title>Website Cards - Interactive Gallery</title>
        <meta name="description" content="Your personal website collection" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <div className="container">
        <header className="header">
          <h1 className="title">Website Gallery</h1>
          <p className="subtitle">Add, organize, and explore your favorite websites</p>
        </header>

        <button className="add-btn" onClick={() => setIsAdding(!isAdding)}>
          {isAdding ? '✕ Cancel' : '+ Add Website'}
        </button>

        {isAdding && (
          <div className="add-form">
            <input
              type="text"
              placeholder="Website Name"
              value={newWebsite.name}
              onChange={(e) => setNewWebsite({ ...newWebsite, name: e.target.value })}
              className="input"
            />
            <input
              type="url"
              placeholder="Website URL (https://...)"
              value={newWebsite.url}
              onChange={(e) => setNewWebsite({ ...newWebsite, url: e.target.value })}
              className="input"
            />
            <input
              type="url"
              placeholder="Image URL (optional)"
              value={newWebsite.image}
              onChange={(e) => setNewWebsite({ ...newWebsite, image: e.target.value })}
              className="input"
            />
            <input
              type="text"
              placeholder="Description (optional)"
              value={newWebsite.description}
              onChange={(e) => setNewWebsite({ ...newWebsite, description: e.target.value })}
              className="input"
            />
            <button onClick={addWebsite} className="submit-btn">Add to Gallery</button>
          </div>
        )}

        <div className="grid">
          {websites.map((website, index) => (
            <div
              key={website.id}
              className="card"
              draggable
              onDragStart={(e) => handleDragStart(e, index)}
              onDragOver={handleDragOver}
              onDrop={(e) => handleDrop(e, index)}
            >
              <button
                className="delete-btn"
                onClick={(e) => {
                  e.stopPropagation()
                  deleteWebsite(website.id)
                }}
              >
                ✕
              </button>
              <a href={website.url} target="_blank" rel="noopener noreferrer" className="card-link">
                <div
                  className="card-image"
                  style={{ backgroundImage: `url(${website.image})` }}
                />
                <div className="card-content">
                  <h3 className="card-title">{website.name}</h3>
                  {website.description && (
                    <p className="card-description">{website.description}</p>
                  )}
                  <span className="card-url">{website.url}</span>
                </div>
              </a>
            </div>
          ))}
        </div>

        {websites.length === 0 && !isAdding && (
          <div className="empty-state">
            <p>No websites yet. Click "Add Website" to get started!</p>
          </div>
        )}
      </div>
    </>
  )
}
