import { ImageResponse } from 'next/og'

export const dynamic = 'force-static'

export const size = {
    width: 1200,
    height: 630,
}
export const contentType = 'image/png'
export const alt = 'NationCHAT - The Place Where Fun Begins'

// Branded Open Graph card shared by every page (file-based metadata).
export default function OpengraphImage() {
    return new ImageResponse(
        (
            <div
                style={{
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    padding: '72px 84px',
                    background: 'linear-gradient(135deg,#0b1020 0%,#111a35 60%,#16213f 100%)',
                }}
            >
                <div style={{ display: 'flex', alignItems: 'center' }}>
                    {/* brand tile */}
                    <div
                        style={{
                            width: 150,
                            height: 150,
                            borderRadius: 34,
                            background: 'linear-gradient(135deg,#8b5cf6 0%,#6d28d9 52%,#0e7490 100%)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: '#ffffff',
                            fontSize: 82,
                            fontWeight: 800,
                            position: 'relative',
                        }}
                    >
                        #
                        <div
                            style={{
                                position: 'absolute',
                                right: -10,
                                bottom: -10,
                                width: 34,
                                height: 34,
                                borderRadius: '50%',
                                background: '#34d399',
                                border: '5px solid #0b1020',
                                display: 'flex',
                            }}
                        />
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', marginLeft: 48 }}>
                        <div style={{ display: 'flex', fontSize: 92, fontWeight: 800, color: '#ffffff', letterSpacing: '-2px' }}>
                            Nation<span style={{ color: '#a78bfa', display: 'flex' }}>CHAT</span>
                        </div>
                        <div style={{ display: 'flex', fontSize: 32, color: '#94a3b8', marginTop: 14 }}>
                            The place where fun begins · IRC since 2014
                        </div>
                    </div>
                </div>

                <div style={{ display: 'flex', gap: 18, marginTop: 64 }}>
                    {['SSL +6697', 'IPv4 & IPv6', 'Webchat in browser'].map((chip) => (
                        <div
                            key={chip}
                            style={{
                                display: 'flex',
                                padding: '12px 26px',
                                borderRadius: 999,
                                border: '2px solid rgba(34,211,238,0.35)',
                                color: '#67e8f9',
                                fontSize: 24,
                                fontWeight: 700,
                                background: 'rgba(34,211,238,0.08)',
                            }}
                        >
                            {chip}
                        </div>
                    ))}
                </div>

                <div style={{ display: 'flex', fontSize: 28, color: '#475569', marginTop: 56 }}>
                    nationchat.org
                </div>
            </div>
        ),
        {
            ...size,
        }
    )
}
