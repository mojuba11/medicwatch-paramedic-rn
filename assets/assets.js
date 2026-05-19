/**
 * Consolidated Static Resources Asset Map Registry
 * Enforces uniform image, token, and high-frequency audio pathways across visual view structures
 */

const audioAssets = {
  // Custom emergency siren loop file reference
  emergencySiren: require('./audio/emergency_siren.mp3'),
};

const mapMarkerIcons = {
  patientTarget: require('./markers/patient_pin.png'),
  ambulanceNode: require('./markers/ambulance_vector.png'),
};

export { audioAssets, mapMarkerIcons };