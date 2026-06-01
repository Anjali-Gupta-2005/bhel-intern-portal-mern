import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div style={{
      minHeight: '100vh', display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center', gap: '16px',
      fontFamily: 'var(--font-display)'
    }}>
      <h1 style={{ fontSize: '72px', fontWeight: 800, color: 'var(--bhel-blue)' }}>404</h1>
      <p style={{ fontSize: '18px', color: 'var(--text-mid)' }}>Page not found</p>
      <Link to="/" style={{ color: 'var(--bhel-blue)', fontWeight: 600 }}>← Go Home</Link>
    </div>
  );
}