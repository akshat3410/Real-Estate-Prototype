'use client';

export default function GlobalError({ error, reset }) {
    return (
        <html>
            <body style={{
                height: '100vh',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                background: '#F8F8F6',
                fontFamily: 'sans-serif'
            }}>
                <h2 style={{ fontSize: '2rem', marginBottom: '1rem', fontFamily: 'serif' }}>
                    Something went wrong!
                </h2>
                <button
                    onClick={() => reset()}
                    style={{
                        padding: '1rem 2rem',
                        background: '#0A0A0A',
                        color: 'white',
                        border: 'none',
                        cursor: 'pointer'
                    }}
                >
                    Try again
                </button>
            </body>
        </html>
    );
}
