import { renderHook, act } from '@testing-library/react-hooks';
import React from 'react';
import { DutyStatusProvider, useDutyStatus } from '../src/store/DutyStatusContext';

describe('Paramedic Inbound Dispatch Lifecycle Verification Tests', () => {
  const wrapper = ({ children }) => <DutyStatusProvider>{children}</DutyStatusProvider>;

  it('should transition seamlessly into tactical alert state upon receiving a validated incident telemetry block', () => {
    const { result } = renderHook(() => useDutyStatus(), { wrapper });

    const mockIncomingIncident = {
      incidentId: 'TEST_INCIDENT_102',
      triageCategory: 'BREATHING',
      coordinates: { latitude: 6.4281, longitude: 3.4219 },
      patientName: 'Captain Alao',
      medicalProfile: { bloodType: 'O+', allergies: ['N/A'] }
    };

    // Simulate an emergency ingress event triggered by the socket manager middleware
    act(() => {
      result.current.triggerIncomingAlert(mockIncomingIncident);
    });

    // Enforce assertions confirming the UI layer is forced to display the fullscreen modal override
    expect(result.current.isAlertVisible).toBe(true);
    expect(result.current.activeIncident.patientName).toEqual('Captain Alao');
    expect(result.current.activeIncident.triageCategory).toEqual('BREATHING');
  });

  it('should clear down incident arrays perfectly when field crews signal a case resolution status', () => {
    const { result } = renderHook(() => useDutyStatus(), { wrapper });

    act(() => {
      result.current.clearIncident();
    });

    expect(result.current.activeIncident).toBeNull();
    expect(result.current.isAlertVisible).toBe(false);
  });
});