"use client";

import React, { useState, useCallback } from 'react';
import dynamic from 'next/dynamic';
import Sidebar from '../Sidebar';
import styles from './DashboardLayout.module.css';
import { Pause, ArrowRight, Battery, Signal, ChevronUp, ChevronDown, ChevronLeft, ChevronRight, RefreshCcw, Wifi, WifiOff, Plus, Minus } from 'lucide-react';
import { useRos } from '@/context/RosContext';

// Lazy load the heavy views to prevent blocking the initial render
const MapView = dynamic(() => import('../MapView'), { ssr: false, loading: () => <div className={styles.placeholderMap}>Loading 3D Engine...</div> });
const CameraView = dynamic(() => import('../CameraView'), { ssr: false, loading: () => <div className={styles.placeholderCamera}>Loading Video Stream...</div> });

export default function DashboardLayout() {
  const [primaryView, setPrimaryView] = useState<'camera' | 'map'>('camera');
  const [isAutoMode, setIsAutoMode] = useState(true);
  const { status, publishCmdVel, stopRobot } = useRos();

  const toggleView = useCallback(() => {
    setPrimaryView(prev => prev === 'camera' ? 'map' : 'camera');
  }, []);

  const drive = useCallback((linear: number, angular: number) => () => {
    publishCmdVel(linear, angular);
  }, [publishCmdVel]);

  const stop = useCallback(() => {
    publishCmdVel(0, 0);
  }, [publishCmdVel]);

  return (
    <div className={styles.container}>
      <Sidebar />
      
      {/* View Containers - Keeps them mounted so streams don't restart */}
      <div 
        className={primaryView === 'camera' ? styles.viewMain : styles.viewPip}
        onClick={primaryView !== 'camera' ? toggleView : undefined}
      >
        <div style={{ pointerEvents: primaryView === 'camera' ? 'auto' : 'none', width: '100%', height: '100%' }}>
          <CameraView />
        </div>
      </div>

      <div 
        className={primaryView === 'map' ? styles.viewMain : styles.viewPip}
        onClick={primaryView !== 'map' ? toggleView : undefined}
      >
        <div style={{ pointerEvents: primaryView === 'map' ? 'auto' : 'none', width: '100%', height: '100%' }}>
          <MapView />
        </div>
      </div>

      {/* Zoom Controls (Bottom Left, above PiP) */}
      <div className={styles.zoomControls}>
        <button className={styles.zoomBtn}><Plus size={14} color="white" strokeWidth={3} /></button>
        <div className={styles.zoomSlider}>
           <div className={styles.zoomSliderThumb}></div>
        </div>
        <button className={styles.zoomBtn}><Minus size={14} color="white" strokeWidth={3} /></button>
      </div>

      {/* Top Left Status & Goal */}
      <div className={styles.topLeft}>
        <div className={styles.statusPanel}>
          <span className={styles.statusLabel}>
            Status
            {status === 'connected' ? <Wifi size={12} color="var(--accent-green)" style={{marginLeft: 4, display: 'inline'}} /> : <WifiOff size={12} color="var(--accent-red)" style={{marginLeft: 4, display: 'inline'}} />}
          </span>
          <span className={styles.statusValue}>
            {status === 'connected' ? 'On Mission 1234' : 'Connecting...'}
          </span>
          <button className={styles.pauseBtn} onClick={stopRobot}>
            <Pause size={12} fill="white" />
          </button>
        </div>
        <button className={styles.goalBtn}>
          <span>QUICK GOAL</span>
          <div className={styles.iconCircle}><ArrowRight size={14} color="white" /></div>
        </button>
      </div>

      {/* Top Center Telemetry & View Toggle */}
      <div className={styles.topCenter}>
        <div className={`glass-panel ${styles.telemetryPanel}`}>
          <div className={styles.telemetryItem}>
            <span>100%</span>
            <Battery size={18} color="var(--accent-green)" fill="var(--accent-green)" />
          </div>
          <div className={styles.telemetryItem}>
            <Signal size={16} color="var(--accent-green)" />
            <span>Strong</span>
          </div>
          <div className={styles.telemetryItem}>
            <span>Failsafe</span>
            <span>Okay</span>
            <div className={styles.greenDot} />
          </div>
          <div className={styles.telemetryItem}>
            <span>System</span>
            <span>Okay</span>
            <div className={styles.greenDot} />
          </div>
        </div>
        <button className={`glass-panel ${styles.viewToggleBtn}`} onClick={toggleView}>
          {primaryView === 'camera' ? 'Map View' : 'Camera View'}
        </button>
      </div>

      {/* Top Right Mode & Initiate */}
      <div className={styles.topRight}>
        <div className={styles.modePanel}>
          <span className={styles.modeLabelText}>MODE</span>
          <div className={styles.modeToggleTrack} onClick={() => setIsAutoMode(!isAutoMode)}>
            <div className={`${styles.modeSlider} ${isAutoMode ? styles.sliderAuto : styles.sliderManual}`} />
            <span className={`${styles.modeOption} ${isAutoMode ? styles.textWhite : styles.textDark}`}>AUTO</span>
            <span className={`${styles.modeOption} ${!isAutoMode ? styles.textWhite : styles.textDark}`}>MANUAL</span>
          </div>
        </div>
        <button className={styles.initiateBtn}>
          <span className={styles.initiateText}>INITIATE</span>
          <div className={styles.initiateIconCircle}>
            <ArrowRight size={14} color="white" />
          </div>
        </button>
      </div>

      {/* Bottom Right Controls */}
      <div className={styles.bottomRight}>
        <button className={styles.estopBtn} onClick={stopRobot}>
          <div className={styles.estopInner}>
            <RefreshCcw size={40} color="white" strokeWidth={2.5} />
          </div>
          {"EMERGENCY".split("").map((c, i) => (
            <span key={`top-${i}`} className={styles.estopCharTop} style={{ transform: `translateX(-50%) rotate(${(i - 4) * 10}deg)` }}>
              {c}
            </span>
          ))}
          {"STOP".split("").map((c, i) => (
            <span key={`bot-${i}`} className={styles.estopCharBot} style={{ transform: `translateX(-50%) rotate(${(i - 1.5) * -18}deg)` }}>
              {c}
            </span>
          ))}
        </button>
        
        <div className={styles.dpadContainer}>
          <div className={styles.dpadInner}>
            <span className={`${styles.dpadLetter} ${styles.dpadLetterTop}`}>W</span>
            <span className={`${styles.dpadLetter} ${styles.dpadLetterRight}`}>D</span>
            <span className={`${styles.dpadLetter} ${styles.dpadLetterBottom}`}>S</span>
            <span className={`${styles.dpadLetter} ${styles.dpadLetterLeft}`}>A</span>
            <div className={styles.dpadCenterText}>
              <span>⌘ +</span>
              <span>key</span>
            </div>
          </div>
          
          <button className={`${styles.dpadBtn} ${styles.dpadBtnTop}`} onMouseDown={drive(1.0, 0)} onMouseUp={stop} onMouseLeave={stop}><ChevronUp size={24} /></button>
          <button className={`${styles.dpadBtn} ${styles.dpadBtnRight}`} onMouseDown={drive(0, -1.0)} onMouseUp={stop} onMouseLeave={stop}><ChevronRight size={24} /></button>
          <button className={`${styles.dpadBtn} ${styles.dpadBtnBottom}`} onMouseDown={drive(-1.0, 0)} onMouseUp={stop} onMouseLeave={stop}><ChevronDown size={24} /></button>
          <button className={`${styles.dpadBtn} ${styles.dpadBtnLeft}`} onMouseDown={drive(0, 1.0)} onMouseUp={stop} onMouseLeave={stop}><ChevronLeft size={24} /></button>
        </div>
      </div>

    </div>
  );
}
