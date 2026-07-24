import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function ChatScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>AI Companion</Text>
      <Text style={styles.sub}>
        Your AI mental health companion is being set up.
        Chat feature coming next.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, padding: 20,
    backgroundColor: '#fff',
    paddingTop: 60,
  },
  title: {
    fontSize: 24, fontWeight: 'bold',
    color: '#1a1a1a', marginBottom: 12,
  },
  sub: {
    fontSize: 15, color: '#666', lineHeight: 22,
  },
});