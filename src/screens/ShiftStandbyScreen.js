import React, { useEffect } from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { useDutyStatus } from '../store/DutyStatusContext';
import DutyToggleSwitch from '../components/DutyToggleSwitch';
import CriticalAlertHUD from '../components/CriticalAlertHUD';
import { useSocketRoom } from '../hooks/useSocketRoom';
import { useLocationTracker } from '../hooks/useLocationTracker';
import { NotificationService } from '../services/NotificationService';

export default function ShiftStandbyScreen() {
  const { isOnDuty, toggleDuty, activeIncident, isAlertVisible, triggerIncomingAlert, acceptIncident, rejectIncident } = useDutyStatus();

  // Instantiate live network connectivity sockets and tracker parameters
  const socket = useSocketRoom(triggerIncomingAlert);
  useLocationTracker(isOnDuty, socket, activeIncident);

  useEffect(() => {
    NotificationService.initialize(triggerIncomingAlert);
  }, [triggerIncomingAlert]);

  return (
    <View style={styles.canvasContainer}>
      <View style={styles.statusPanel}>
        <Text style={styles.appTitleLabel}>MEDICWATCH FIELD RESPONDER</Text>
        <View style={[styles.indicatorLight, isOnDuty ? styles.lightOn : styles.lightOff]} />
      </View>

      <View style={styles.centerPromptBox}>
        <Text style={styles.radarText}>
          {isOnDuty ? '📡 SCANNING ACTIVE PATIENT RADIUS...' : 'SYSTEM STANDBY SECURE'}
        </Text>
      </View>

      <View style={styles.bottomControlWrapper}>
        <DutyToggleSwitch isOnDuty={isOnDuty} onToggle={toggleDuty} />
        
        {isOnDuty && (
          <TouchableOpacity 
            style={styles.mockTriggerBtn}
            onPress={() => NotificationService.simulateIncomingEmergencyMock(triggerIncomingAlert)}
          >
            <Text style={styles.mockTriggerBtnText}>⚡ SIMULATE INBOUND TEST ALERT</Text>
          </TouchableOpacity>
        )}
      </View>

      <CriticalAlertHUD 
        visible={isAlertVisible}
        incident={activeIncident}
        onAccept={acceptIncident}
        onReject={rejectIncident}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  canvasContainer: { flex: 1, backgroundColor: '#020617', padding: 24, justifyContent: 'space-between' },
  statusPanel: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 16 },
  appTitleLabel: { color: '#94a3b8', fontSize: 12, fontWeight: '800', letterSpacing: 1.5 },
  indicatorLight: { width: 12, height: 12, borderRadius: 6 },
  lightOn: { backgroundColor: '#10b981' },
  lightOff: { backgroundColor: '#ef4444' },
  centerPromptBox: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  radarText: { color: '#475569', fontSize: 14, fontWeight: '700', letterSpacing: 0.5 },
  bottomControlWrapper: { gap: 16, marginBottom: 16 },
  mockTriggerBtn: { height: 48, borderRadius: 8, borderWidth: 1, borderColor: '#e11d48', borderStyle: 'dashed', justifyContent: 'center', alignItems: 'center' },
  mockTriggerBtnText: { color: '#e11d48', fontSize: 12, fontWeight: '700', letterSpacing: 0.5 }
});