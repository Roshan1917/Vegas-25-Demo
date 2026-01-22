export default function FastPage() {
  return (
    <div style={{ 
      minHeight: '100vh', 
      backgroundColor: '#f9fafb', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center',
      fontFamily: 'system-ui, sans-serif'
    }}>
      <div style={{ textAlign: 'center', maxWidth: '600px', padding: '2rem' }}>
        <h1 style={{ 
          fontSize: '3rem', 
          fontWeight: 'bold', 
          color: '#1f2937',
          marginBottom: '1rem'
        }}>
          Policy Radar
        </h1>
        <p style={{ 
          fontSize: '1.25rem', 
          color: '#6b7280',
          marginBottom: '2rem'
        }}>
          Instant policy audits. Clear fixes.
        </p>
        <div style={{ 
          display: 'flex', 
          gap: '1rem', 
          justifyContent: 'center',
          marginBottom: '2rem'
        }}>
          <span style={{ 
            backgroundColor: '#dcfce7', 
            color: '#166534', 
            padding: '0.5rem 1rem', 
            borderRadius: '9999px',
            fontSize: '0.875rem',
            fontWeight: '500'
          }}>
            Review time ↓ 65–75%
          </span>
          <span style={{ 
            backgroundColor: '#dbeafe', 
            color: '#1e40af', 
            padding: '0.5rem 1rem', 
            borderRadius: '9999px',
            fontSize: '0.875rem',
            fontWeight: '500'
          }}>
            Fines/disputes ↓ up to 40%
          </span>
        </div>
        <button 
          onClick={() => window.location.href = '/upload-preview'}
          style={{
            backgroundColor: '#145cfb',
            color: 'white',
            padding: '0.75rem 2rem',
            fontSize: '1.125rem',
            fontWeight: '500',
            border: 'none',
            borderRadius: '0.5rem',
            cursor: 'pointer',
            transition: 'background-color 0.2s'
          }}
          onMouseOver={(e) => e.target.style.backgroundColor = '#0f4fd4'}
          onMouseOut={(e) => e.target.style.backgroundColor = '#145cfb'}
        >
          Start
        </button>
      </div>
    </div>
  )
}
