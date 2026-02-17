'use client';

export default function Loading() {
    return (
        <div style={{
            height: '100vh',
            width: '100vw',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: '#F8F8F6',
            position: 'fixed',
            top: 0,
            left: 0,
            zIndex: 9999
        }}>
            <div style={{
                width: '40px',
                height: '40px',
                border: '2px solid rgba(0,0,0,0.1)',
                borderTopColor: '#C5A028',
                borderRadius: '50%',
                animation: 'spin 1s ease-in-out infinite'
            }}></div>
            <style jsx>{`
                @keyframes spin {
                    to { transform: rotate(360deg); }
                }
            `}</style>
        </div>
    );
}
