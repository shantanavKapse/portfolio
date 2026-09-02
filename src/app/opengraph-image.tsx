import { ImageResponse } from 'next/og';

export const alt = 'Shantanav Kapse | Fullstack & Generative AI Engineer';
export const size = {
    width: 1200,
    height: 630,
};
export const contentType = 'image/png';

export default async function Image() {
    return new ImageResponse(
        (
            <div
                style={{
                    height: '100%',
                    width: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    backgroundColor: '#0f1117',
                    padding: '60px 80px',
                    fontFamily: 'sans-serif',
                    position: 'relative',
                }}
            >
                {/* Background glow blooms */}
                <div
                    style={{
                        position: 'absolute',
                        top: '-100px',
                        right: '-100px',
                        width: '500px',
                        height: '500px',
                        borderRadius: '50%',
                        background: 'radial-gradient(circle, rgba(16,185,129,0.18) 0%, rgba(15,17,23,0) 70%)',
                    }}
                />
                <div
                    style={{
                        position: 'absolute',
                        bottom: '-100px',
                        left: '-100px',
                        width: '500px',
                        height: '500px',
                        borderRadius: '50%',
                        background: 'radial-gradient(circle, rgba(59,130,246,0.12) 0%, rgba(15,17,23,0) 70%)',
                    }}
                />

                {/* Top bar with terminal dots */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <div style={{ width: 14, height: 14, borderRadius: '50%', backgroundColor: '#ff5f57' }} />
                        <div style={{ width: 14, height: 14, borderRadius: '50%', backgroundColor: '#febc2e' }} />
                        <div style={{ width: 14, height: 14, borderRadius: '50%', backgroundColor: '#28c840' }} />
                        <span style={{ color: '#64748b', fontSize: 16, fontFamily: 'monospace', marginLeft: 16 }}>
                            shantanav.dev — portfolio
                        </span>
                    </div>
                    <span
                        style={{
                            padding: '6px 16px',
                            backgroundColor: 'rgba(16,185,129,0.1)',
                            border: '1px solid rgba(16,185,129,0.25)',
                            borderRadius: '999px',
                            color: '#34d399',
                            fontSize: 14,
                            fontWeight: 600,
                            letterSpacing: '0.05em',
                        }}
                    >
                        AVAILABLE FOR WORK
                    </span>
                </div>

                {/* Main Hero Branding */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <h1
                        style={{
                            fontSize: 64,
                            fontWeight: 800,
                            color: '#ffffff',
                            letterSpacing: '-0.03em',
                            margin: 0,
                            lineHeight: 1.1,
                        }}
                    >
                        Shantanav Kapse
                    </h1>
                    <p
                        style={{
                            fontSize: 28,
                            color: '#34d399',
                            margin: 0,
                            fontWeight: 600,
                            letterSpacing: '-0.01em',
                        }}
                    >
                        Fullstack &amp; Generative AI Engineer
                    </p>
                    <p
                        style={{
                            fontSize: 20,
                            color: '#94a3b8',
                            margin: 0,
                            maxWidth: '850px',
                            lineHeight: 1.5,
                        }}
                    >
                        Architecting high-concurrency backend microservices, production RAG pipelines, and resilient distributed architectures.
                    </p>
                </div>

                {/* Bottom Tech Pills and URL */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{ display: 'flex', gap: '10px' }}>
                        {['Python', 'FastAPI', 'Next.js', 'PostgreSQL', 'RAG Pipelines', 'Kafka'].map((tech) => (
                            <span
                                key={tech}
                                style={{
                                    padding: '6px 14px',
                                    backgroundColor: 'rgba(255,255,255,0.05)',
                                    border: '1px solid rgba(255,255,255,0.1)',
                                    borderRadius: '8px',
                                    color: '#cbd5e1',
                                    fontSize: 14,
                                    fontFamily: 'monospace',
                                }}
                            >
                                {tech}
                            </span>
                        ))}
                    </div>
                    <span style={{ color: '#64748b', fontSize: 16, fontFamily: 'monospace' }}>
                        portfolio-shantanav.vercel.app
                    </span>
                </div>
            </div>
        ),
        {
            ...size,
        }
    );
}
