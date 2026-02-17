import Link from 'next/link';

export default function NotFound() {
    return (
        <div style={{
            height: '100vh',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            background: '#0A0A0A',
            color: 'white',
            textAlign: 'center',
            gap: '2rem'
        }}>
            <h1 style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '8rem',
                lineHeight: 1,
                color: '#C5A028'
            }}>404</h1>

            <h2 style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '2rem',
                fontWeight: 300
            }}>Page Not Found</h2>

            <p style={{
                fontFamily: 'var(--font-body)',
                color: '#888',
                maxWidth: '400px'
            }}>
                The page you are looking for has been moved or does not exist.
            </p>

            <Link href="/" style={{
                padding: '1rem 3rem',
                border: '1px solid #C5A028',
                color: 'white',
                textTransform: 'uppercase',
                fontSize: '0.8rem',
                letterSpacing: '0.2em',
                marginTop: '2rem',
                transition: 'all 0.3s ease'
            }}>
                Return Home
            </Link>
        </div>
    );
}
