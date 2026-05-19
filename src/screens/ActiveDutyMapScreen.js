import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useDutyStatus } from '../store/DutyStatusContext';
import PatientVitalsCard from '../components/PatientVitalsCard';

export default function ActiveDutyMapScreen() {
  const { activeIncident, clearIncident } = useDutyStatus();

  return (
    <View style={styles.canvasContainer}>
      {/* Simulation Map Block Wrapper */}
      <View style={styles.mapVectorMockCanvas}>
        <Text style={styles.mapPlaceholderLabel}>🗺️ NAVIGATION VECTOR ACTIVE</Text>
        <Text style={styles.coordinatesLabel}>
          TARGET GPS: {activeIncident?.coordinates?.latitude}, {activeIncident?.coordinates?.longitude}
        </Text>
      </View>

      {/* Persistent Info Overlay Panel */}
      <View style={styles.hudOverlayPanel}>
        <PatientVitalsCard 
          patientName={activeIncident?.patientName || 'Emergency Patient'} 
          profile={activeIncident?.medicalProfile}
        />
        
        <TouchableOpacity style={styles.btnComplete} onPress={clearIncident}>
          <Text style={styles.btnCompleteText}>MARK INCIDENT RECOVERY RESOLVED</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  canvasContainer: { flex: 1, backgroundColor: '#020617' },
  mapVectorMockCanvas: { flex: 1, backgroundColor: '#0f172a', justifyContent: 'center', alignItems: 'center' },
  mapPlaceholderLabel: { color: '#e11d48', fontWeight: '800', fontSize: 16, letterSpacing: 1 },
  coordinatesLabel: { color: '#64748b', fontSize: 12, fontFamily: 'Consolas', marginTop: 8 },
  hudOverlayPanel: { backgroundColor: '#020617', padding: 24, gap: 16 },
  btnComplete: { height: 54, backgroundColor: '#10b981', borderRadius: 8, justifyContent: 'center', alignItems: 'center' },
  btnCompleteText: { color: '#ffffff', fontWeight: '800', fontSize: 14, letterSpacing: 0.5 }
});