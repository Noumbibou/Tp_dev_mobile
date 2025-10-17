import React from 'react';
import {Image, StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Image source={require('./assets/emsi.png')}
        style={styles.logo}
        resizeMode="contain"
     />
     <Text style = {styles.schoolName}>EMSI MAARIF</Text>

      <View style={styles.info}>
        <Text style={styles.label}>Nom: <Text style={styles.value}>Fomin</Text></Text>
        <Text style={styles.label}>Prenom: <Text style={styles.value}>William</Text></Text>
        <Text style={styles.label}>Année universitaire: <Text style={styles.value}>2025 / 2026</Text></Text>        
      </View>

    </View>

    
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f6f7fb',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  logo: {
    width: 200,
    height: 200,
  },
  schoolName: {
    fontSize: 22,
    fontWeight: 'bold',
    marginTop: 20,
    color: '#1f2937',
    letterSpacing: 1,
  },
  info: {
    grap: 8,
    alignItems: 'center',
  
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#6b7280',
    fontWeight: '500',
  },
  value: {
    fontSize: 17,
    color: '#111827',
    fontWeight: 'bold',
  },
});
  