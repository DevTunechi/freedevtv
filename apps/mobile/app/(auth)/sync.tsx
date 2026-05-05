import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
// Import from the legacy path to satisfy Expo v54 requirements
import * as FileSystem from 'expo-file-system/legacy';
import { ShieldCheck } from 'lucide-react-native';

const NEON_GREEN = '#39FF14';

export default function SyncScreen() {
  const router = useRouter();
  const [status, setStatus] = useState('Initializing Library...');

  useEffect(() => {
    const performSync = async () => {
      try {
        const docDir = FileSystem.documentDirectory;
        if (!docDir) throw new Error("Storage directory unavailable");
        
        const CHANNEL_FILE_PATH = `${docDir}channels.json`;

        const response = await fetch('https://iptv-org.github.io/iptv/index.m3u');
        const data = await response.text();
        
        setStatus('Processing 13,000+ Channels...');
        
        const lines = data.split('\n');
        const results = [];
        for (let i = 0; i < lines.length; i++) {
          if (lines[i].startsWith('#EXTINF')) {
            const name = lines[i].split(',')[1] || 'Unknown Channel';
            const url = lines[i + 1];
            results.push({ name, url });
          }
        }

        const jsonString = JSON.stringify(results);
        // Using the legacy bridge method
        await FileSystem.writeAsStringAsync(CHANNEL_FILE_PATH, jsonString);

        setStatus('Sync Complete');
        setTimeout(() => router.replace('/(tabs)'), 1000);
      } catch (error) {
        setStatus('Sync Failed. Check Connection.');
        console.error("Sync Error:", error);
      }
    };

    performSync();
  }, []);

  return (
    <View style={styles.container}>
      <ShieldCheck color={NEON_GREEN} size={48} />
      <Text style={styles.title}>NEON-STREAM</Text>
      <ActivityIndicator color={NEON_GREEN} size="large" style={{ marginVertical: 20 }} />
      <Text style={styles.status}>{status}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000', alignItems: 'center', justifyContent: 'center' },
  title: { color: '#fff', fontSize: 24, fontWeight: '900', letterSpacing: 4, marginTop: 10 },
  status: { color: '#444', fontSize: 12, fontWeight: 'bold', textTransform: 'uppercase' }
});