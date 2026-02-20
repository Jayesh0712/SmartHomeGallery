import React from 'react';
import {SafeAreaView, StatusBar, StyleSheet, View} from 'react-native';
import SmartHeroGallery from './src/SmartHeroGallery';

export default function App() {
  return (
    <SafeAreaView style={styles.root}>
      <StatusBar backgroundColor="#ffffffff" />
      <View style={styles.container}>
        <SmartHeroGallery />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: {flex: 1, backgroundColor: '#f5f5f5'},
  container: {flex: 1,margin:3},
});