import React from 'react';
import { SafeAreaView, StatusBar, StyleSheet, View } from 'react-native';
import { DutyStatusProvider } from './src/store/DutyStatusContext';
import ParamedicNavigator from './src/navigation/ParamedicNavigator';

export default function App() {
  return (
    <View style={styles.appViewContainer}>
      <StatusBar 
        barStyle="light-content" 
        backgroundColor="#020617" 
        translucent={false} 
      />
      <DutyStatusProvider>
        <SafeAreaView style={styles.safeAreaWorkspace}>
          <ParamedicNavigator />
        </SafeAreaView>
      </DutyStatusProvider>
    </View>
  );
}

const styles = StyleSheet.create({
  appViewContainer: {
    flex: 1,
    backgroundColor: '#020617', // Strict alignment with brand dark theme canvas
  },
  safeAreaWorkspace: {
    flex: 1,
  },
});