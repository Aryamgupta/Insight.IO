"use client";

import React, { createContext, useContext, useEffect, useState, useRef } from 'react';
import { Ros, Topic } from 'roslib';

type ConnectionStatus = 'connected' | 'error' | 'closed' | 'connecting';

interface RosContextType {
  ros: Ros | null;
  status: ConnectionStatus;
  publishCmdVel: (linear: number, angular: number) => void;
  stopRobot: () => void;
}

const RosContext = createContext<RosContextType | undefined>(undefined);

export function RosProvider({ children }: { children: React.ReactNode }) {
  const [status, setStatus] = useState<ConnectionStatus>('connecting');
  const [rosInstance, setRosInstance] = useState<Ros | null>(null);
  const cmdVelTopicRef = useRef<Topic | null>(null);

  useEffect(() => {
    // Initialize ROS connection to standard rosbridge_server port
    const ros = new Ros({
      url: 'ws://localhost:9090'
    });

    ros.on('connection', () => {
      console.log('Connected to ROS Bridge websocket server.');
      setStatus('connected');
    });

    ros.on('error', (error) => {
      console.error('Error connecting to ROS Bridge websocket server:', error);
      setStatus('error');
    });

    ros.on('close', () => {
      console.log('Connection to ROS Bridge websocket server closed.');
      setStatus('closed');
    });

    // eslint-disable-next-line react-hooks/set-state-in-effect
    setRosInstance(ros);

    // Setup publisher for teleoperation
    cmdVelTopicRef.current = new Topic({
      ros: ros,
      name: '/cmd_vel',
      messageType: 'geometry_msgs/Twist'
    });

    return () => {
      ros.close();
    };
  }, []);

  const publishCmdVel = (linear: number, angular: number) => {
    if (status !== 'connected' || !cmdVelTopicRef.current) return;

    // We can just pass a plain JS object instead of using the Message constructor
    const twist = {
      linear: { x: linear, y: 0, z: 0 },
      angular: { x: 0, y: 0, z: angular }
    };
    cmdVelTopicRef.current.publish(twist);
  };

  const stopRobot = () => {
    publishCmdVel(0, 0);
  };

  return (
    <RosContext.Provider value={{ ros: rosInstance, status, publishCmdVel, stopRobot }}>
      {children}
    </RosContext.Provider>
  );
}

export function useRos() {
  const context = useContext(RosContext);
  if (context === undefined) {
    throw new Error('useRos must be used within a RosProvider');
  }
  return context;
}
