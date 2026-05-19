import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function PatientVitalsCard({ patientName, profile }) {
  return (
    <View style={styles.cardContainer}>
      <Text style={styles.sectionHeaderTitle}>SECURE PATIENT RECORD PROFILE</Text>
      <Text style={styles.nameHeader}>{patientName}</Text>
      
      <View style={styles.rowGrid}>
        <View style={styles.gridCell}>
          <Text style={styles.cellLabel}>BLOOD GROUP</Text>
          <Text style={[styles.cellValue, { color: '#e11d48' }]}>{profile?.bloodType || 'N/A'}</Text>
        </View>
        <View style={styles.gridCell}>
          <Text style={styles.cellLabel}>ALLERGEN RECORD SCRIPT</Text>
          <Text style={styles.cellValue}>{profile?.allergies?.join(', ') || 'None Declared'}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  cardContainer: { backgroundColor: '#0f172a', padding: 16, borderRadius: 12, borderWidth: 1, borderColor: '#1e293b' },
  sectionHeaderTitle: { color: '#64748b', fontSize: 10, fontWeight: '700', letterSpacing: 1, marginBottom: 8 },
  nameHeader: { color: '#f8fafc', fontSize: 20, fontWeight: '800', marginBottom: 12 },
  rowGrid: { flexDirection: 'row', gap: 16 },
  gridCell: { flex: 1 },
  cellLabel: { color: '#475569', fontSize: 10, fontWeight: '600' },
  cellValue: { color: '#cbd5e1', fontSize: 14, fontWeight: '700', marginTop: 2 }
});