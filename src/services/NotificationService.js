import { Platform } from 'react-native';

export const NotificationService = {
  initialize: (triggerIncomingAlert) => {
    console.log('Notification Service initialized for Paramedic Client Channels.');
    // Real implementation would register Firebase Cloud Messaging listeners here:
    // messaging().onMessage(async remoteMessage => { ... })
  },
  
  simulateIncomingEmergencyMock: (triggerIncomingAlert) => {
    // Structural mock framework representing incoming socket/FCM data frames
    const mockPayload = {
      incidentId: '6646bc7890abcdef12345678',
      triageCategory: 'HEART',
      coordinates: { latitude: 6.4281, longitude: 3.4219 },
      patientName: 'David Alao',
      medicalProfile: {
        bloodType: 'O+',
        allergies: ['Penicillin', 'Peanuts'],
        emergencyContact: '+2348031112222'
      }
    };
    triggerIncomingAlert(mockPayload);
  }
};