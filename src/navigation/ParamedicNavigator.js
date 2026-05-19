import React from 'react';
import { useDutyStatus } from '../store/DutyStatusContext';
import ShiftStandbyScreen from '../screens/ShiftStandbyScreen';
import ActiveDutyMapScreen from '../screens/ActiveDutyMapScreen';

export default function ParamedicNavigator() {
  const { activeIncident, isAlertVisible } = useDutyStatus();

  // If an emergency is accepted and active, swap navigation trees instantly
  if (activeIncident && !isAlertVisible && activeIncident.status === 'RESPONDER_EN_ROUTE') {
    return <ActiveDutyMapScreen />;
  }

  return <ShiftStandbyScreen />;
}