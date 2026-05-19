import React from 'react';
import { Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function CriticalAlertHUD({ visible, incident, onAccept, onReject }) {
  if (!incident) return null;

  return (
    <Modal visible={visible} transparent={true} animationType="slide">
      <View style={styles.overlayShieldContainer}>
        <View style={styles.alertCardCanvas}>
          <Text style={styles.flashHeaderLabel}>🚨 CRITICAL DISPATCH ROUTE INGRESS</Text>
          
          <View style={styles.badgeContainer}>
            <Text style={styles.categoryBadgeText}>{incident.triageCategory} EMERGENCY</Text>
          </View>

          <View style={styles.dataBlock}>
            <Text style={styles.fieldLabel}>PATIENT CONTEXT</Text>
            <Text style={styles.fieldValue}>{incident.patientName}</Text>
          </View>

          <View style={styles.dataBlock}>
            <Text style={styles.fieldLabel}>BLOOD SIGNATURE</Text>
            <Text style={styles.fieldValue}>{incident.medicalProfile?.bloodType || 'Unknown'}</Text>
          </View>

          <View style={styles.actionRowContainer}>
            <TouchableOpacity style={[styles.btn, styles.btnDecline]} onPress={onReject}>
              <Text style={styles.btnText}>DECLINE</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.btn, styles.btnAccept]} onPress={onAccept}>
              <Text style={styles.btnText}>ACCEPT MISSION</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlayShieldContainer: {
    flex: 1,
    backgroundColor: 'rgba(2, 6, 23, 0.95)', // Ultra-dense background shield to completely block secondary view layers
    justifyContent: 'center',
    padding: 20,
  },
  alertCardCanvas: {
    backgroundColor: '#0f172a',
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#e11d48', // High-contrast Rose accent
    padding: 24,
    alignItems: 'center',
  },
  flashHeaderLabel: {
    color: '#e11d48',
    fontWeight: '900',
    fontSize: 18,
    letterSpacing: 1,
    marginBottom: 16,
  },
  badgeContainer: {
    backgroundColor: 'rgba(225, 29, 72, 0.1)',
    paddingVertical: 6,
    paddingHorizontal: 16,
    borderRadius: 20,
    marginBottom: 24,
  },
  categoryBadgeText: { color: '#e11d48', fontWeight: '700', fontSize: 14 },
  dataBlock: { width: '100%', marginBottom: 16, borderBottomWidth: 1, borderBottomColor: '#1e293b', paddingBottom: 8 },
  fieldLabel: { color: '#64748b', fontSize: 11, fontWeight: '600', letterSpacing: 0.5 },
  fieldValue: { color: '#f8fafc', fontSize: 16, fontWeight: '700', marginTop: 2 },
  actionRowContainer: { flexDirection: 'row', width: '100%', marginTop: 16, gap: 12 },
  btn: { flex: 1, height: 50, borderRadius: 8, justifyContent: 'center', alignItems: 'center' },
  btnDecline: { backgroundColor: '#1e293b' },
  btnAccept: { backgroundColor: '#e11d48' },
  btnText: { color: '#ffffff', fontWeight: '700', fontSize: 14 }
});