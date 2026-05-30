"use client";

import React, { useMemo } from 'react';
import { Canvas, useLoader } from '@react-three/fiber';
import { OrbitControls, Grid } from '@react-three/drei';
import { PCDLoader } from 'three/examples/jsm/loaders/PCDLoader.js';

function PCDModel() {
  // Load the downloaded bunny.pcd file from the public directory
  const pcd = useLoader(PCDLoader, '/bunny.pcd');
  
  // Center and scale the point cloud
  useMemo(() => {
    pcd.geometry.center();
    pcd.geometry.computeBoundingSphere();
  }, [pcd]);

  return (
    <points scale={10} rotation={[-Math.PI / 2, 0, 0]}>
      <bufferGeometry attach="geometry" {...pcd.geometry} />
      <pointsMaterial attach="material" size={0.05} color={0xff0000} sizeAttenuation={true} />
    </points>
  );
}

export default function MapView() {
  return (
    <div style={{ width: '100%', height: '100%', backgroundColor: '#111' }}>
      <Canvas camera={{ position: [0, 2, 5], fov: 50 }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1} />
        
        <React.Suspense fallback={null}>
          <PCDModel />
        </React.Suspense>

        <Grid 
          infiniteGrid 
          fadeDistance={50} 
          sectionColor="#3b82f6" 
          cellColor="#333333" 
          cellSize={1} 
          sectionSize={5} 
        />
        <OrbitControls makeDefault />
      </Canvas>
    </div>
  );
}
