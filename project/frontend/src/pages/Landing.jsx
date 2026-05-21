import { Link } from 'react-router-dom';

const Landing = () => {
  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        background:
          'linear-gradient(to right, #0f172a, #1e293b)',
        color: 'white',
        padding: '20px',
      }}
    >
      <div
        style={{
          textAlign: 'center',
          maxWidth: '700px',
        }}
      >
        <h1
          style={{
            fontSize: '64px',
            marginBottom: '20px',
            fontWeight: 'bold',
          }}
        >
          🎬 FLYXO
        </h1>

        <p
          style={{
            fontSize: '22px',
            marginBottom: '40px',
            color: '#cbd5e1',
          }}
        >
          Book movie tickets online with real-time seat
          selection, ticket downloads, and instant
          confirmation emails.
        </p>

        <div
          style={{
            display: 'flex',
            gap: '20px',
            justifyContent: 'center',
            flexWrap: 'wrap',
          }}
        >
          <Link to="/login">
            <button
              className="btn btn-primary"
              style={{
                padding: '14px 32px',
                fontSize: '18px',
              }}
            >
              Login
            </button>
          </Link>

          <Link to="/register">
            <button
              className="btn"
              style={{
                padding: '14px 32px',
                fontSize: '18px',
                background: 'white',
                color: '#111827',
              }}
            >
              Register
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Landing;