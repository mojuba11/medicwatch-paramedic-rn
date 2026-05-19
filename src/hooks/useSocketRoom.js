import { useEffect, useRef, useState } from 'react';
import { io } from 'socket.io-client';
import AsyncStorage from '@react-native-async-storage/async-storage';

export function useSocketRoom(triggerIncomingAlert) {
  const [socket, setSocket] = useState(null);
  const isConnectedRef = useRef(false);

  useEffect(() => {
    let activeSocket = null;

    const configureSocketPipeline = async () => {
      const token = await AsyncStorage.getItem('@paramedic_token');
      if (!token) return;

      activeSocket = io('https://medicwatch-core-backend.onrender.com', {
        auth: { token },
        transports: ['websocket']
      });

      activeSocket.on('connect', () => {
        isConnectedRef.current = true;
        setSocket(activeSocket);
        console.log('Socket pipeline integrated into Paramedic Client Context.');
      });

      // Catch high-priority incidents pushed out by the dispatcher array
      activeSocket.on('event:incident_raised', (incidentData) => {
        triggerIncomingAlert(incidentData);
      });

      activeSocket.on('disconnect', () => {
        isConnectedRef.current = false;
        setSocket(null);
      });
    };

    configureSocketPipeline();

    return () => {
      if (activeSocket) {
        activeSocket.disconnect();
      }
    };
  }, [triggerIncomingAlert]);

  return socket;
}