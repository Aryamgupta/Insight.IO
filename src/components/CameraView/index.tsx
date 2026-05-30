"use client";

import React from 'react';

// Sample video provided in the assignment resources
const FALLBACK_VIDEO_URL = "https://download.blender.org/peach/bigbuckbunny_movies/BigBuckBunny_320x180.mp4";

export default function CameraView() {
  return (
    <div style={{ width: '100%', height: '100%', backgroundColor: '#000', position: 'relative' }}>
      <video 
        autoPlay 
        muted 
        loop
        playsInline
        src={FALLBACK_VIDEO_URL}
        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
      />
      <div style={{
        position: 'absolute',
        top: '10px',
        left: '10px',
        color: 'red',
        fontFamily: 'monospace',
        fontSize: '12px',
        background: 'rgba(0,0,0,0.5)',
        padding: '2px 5px',
        borderRadius: '3px'
      }}>
        • DEMO VIDEO
      </div>
    </div>
  );
}
