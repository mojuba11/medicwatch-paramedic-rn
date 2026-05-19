import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function DutyToggleSwitch({ isOnDuty, onToggle }) {
  return (
    <TouchableOpacity 
      activeOpacity={0.8} 
      onPress={onToggle} 
      style={[styles.track, isOnDuty ? styles.trackActive : styles.trackInactive]}
    >
      <View style={[styles.thumb, isOnDuty ? styles.thumbActive : styles.thumbInactive]} />
      <Text style={styles.statusLabelText}>
        {isOnDuty ? 'ACTIVE SHIFT ON-DUTY' : 'SHIFT STANDBY OFF-DUTY'}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  track: {
    width: '100%',
    height: 56,
    borderRadius: 28,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 6,
    position: 'relative',
  },
  trackActive: { backgroundColor: '#059669' }, // Emerald-600
  trackInactive: { backgroundColor: '#334155' }, // Slate-700
  thumb: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#ffffff',
    position: 'absolute',
  },
  thumbActive: { right: 6 },
  thumbInactive: { left: 6 },
  statusLabelText: {
    flex: 1,
    textAlign: 'center',
    fontFamily: 'Arial',
    fontWeight: '700',
    fontSize: 14,
    color: '#ffffff',
    letterSpacing: 1,
  }
});