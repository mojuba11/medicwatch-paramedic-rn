import { useEffect, useRef } from 'react';
import Geolocation from 'react-native-geolocation-service';
import { Platform, PermissionsAndroid } from 'react-native';

export function useLocationTracker(isOnDuty, socket, activeIncident) {
  const watchIdRef = useRef(null);

  const requestPermissions = async () => {
    if (Platform.OS === 'android') {
      await PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION);
    }
  };

  useEffect(() => {
    requestPermissions();

    if (isOnDuty && socket && socket.connected) {
      // Start tracking coordinates every 5 seconds when On Duty
      watchIdRef.current = Geolocation.watchPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          
          socket.emit('emit:telemetry', {
            incidentId: activeIncident ? activeIncident.incidentId : null,
            latitude,
            longitude,
          });
          console.log(`Telemetry Dispatch: Lat ${latitude}, Lon ${longitude}`);
        },
        (error) => console.error('Location capture exception:', error),
        { enableHighAccuracy: true, distanceFilter: 10, interval: 5000, fastestInterval: 2000 }
      );
    }

    return () => {
      if (watchIdRef.current !== null) {
        Geolocation.clearWatch(watchIdRef.current);
        watchIdRef.current = null;
      }
    };
  }, [isOnDuty, socket, activeIncident]);
}