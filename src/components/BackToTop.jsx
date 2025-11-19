import React, { useEffect, useState } from 'react'

const BackToTop = () => {
  const [visible, setVisible] = useState(false)

  const toggleVisibility = () => {
    if (window.scrollY > 400) setVisible(true)
    else setVisible(false)
  }

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  useEffect(() => {
    window.addEventListener('scroll', toggleVisibility)
    return () => window.removeEventListener('scroll', toggleVisibility)
  }, [])

  return (
    visible && (
      <button
        onClick={scrollToTop}
        style={{
          position: 'fixed',
          bottom: '30px',
          right: '30px',
          backgroundColor: '#00ffff',
          color: '#1a001f',
          border: 'none',
          borderRadius: '50%',
          padding: '12px 15px',
          fontSize: '18px',
          cursor: 'pointer',
          boxShadow: '0 0 10px rgba(0,0,0,0.4)',
          transition: 'transform 0.3s ease',
        }}
        onMouseEnter={(e) => (e.target.style.transform = 'scale(1.1)')}
        onMouseLeave={(e) => (e.target.style.transform = 'scale(1)')}
      >
        ⬆
      </button>
    )
  )
}

export default BackToTop
