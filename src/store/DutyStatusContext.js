import React, { createContext, useContext, useState, useCallback } from 'react';

const DutyStatusContext = createContext(null);

export function DutyStatusProvider({ children }) {
  const [isOnDuty, setIsOnDuty] = useState(false);
  const [activeIncident, setActiveIncident] = useState(null);
  const [isAlertVisible, setIsAlertVisible] = useState(false);

  const toggleDuty = useCallback(() => {
    setIsOnDuty((prev) => {
      const nextState = !prev;
      if (!nextState) {
        setActiveIncident(null);
        setIsAlertVisible(false);
      }
      return nextState;
    });
  }, []);

  const triggerIncomingAlert = useCallback((incidentData) => {
    setActiveIncident(incidentData);
    setIsAlertVisible(true);
  }, []);

  const acceptIncident = useCallback(() => {
    setIsAlertVisible(false);
    if (activeIncident) {
      setActiveIncident(prev => ({ ...prev, status: 'RESPONDER_EN_ROUTE' }));
    }
  }, [activeIncident]);

  const rejectIncident = useCallback(() => {
    setIsAlertVisible(false);
    setActiveIncident(null);
  }, []);

  const clearIncident = useCallback(() => {
    setActiveIncident(null);
    setIsAlertVisible(false);
  }, []);

  return (
    <DutyStatusContext.Provider value={{
      isOnDuty,
      activeIncident,
      isAlertVisible,
      toggleDuty,
      triggerIncomingAlert,
      acceptIncident,
      rejectIncident,
      clearIncident,
      setActiveIncident
    }}>
      {children}
    </DutyStatusContext.Provider>
  );
}

export const useDutyStatus = () => useContext(DutyStatusContext);