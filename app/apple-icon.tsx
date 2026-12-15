import { ImageResponse } from 'next/og'

export const size = { width: 180, height: 180 }
export const contentType = 'image/png'

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#70152F',
          color: '#F3E6D5',
          fontFamily: 'Georgia, serif',
          fontSize: 78,
          fontWeight: 600,
          letterSpacing: -2,
        }}
      >
        YJ<span style={{ color: '#E08AA2' }}>.</span>
      </div>
    ),
    { ...size },
  )
}
