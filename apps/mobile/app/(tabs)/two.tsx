import React from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, Switch, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Coffee, ShieldCheck, Wallet, Landmark } from 'lucide-react-native';
import * as Clipboard from 'expo-clipboard';

const NEON_GREEN = '#39FF14';

export default function SettingsScreen() {
  const [dataUsage, setDataUsage] = React.useState(true);

  const copyToClipboard = async (text: string, label: string) => {
    await Clipboard.setStringAsync(text);
    Alert.alert('Copied!', `${label} has been copied to your clipboard.`);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>SETTINGS & ACCOUNT</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.sectionTitle}>PREFERENCES</Text>
        <View style={styles.settingRow}>
          <View>
            <Text style={styles.settingLabel}>DATA SAVER</Text>
            <Text style={styles.settingSub}>Optimize for 13k streams</Text>
          </View>
          <Switch value={dataUsage} onValueChange={setDataUsage} trackColor={{ false: '#333', true: NEON_GREEN }} />
        </View>

        <Text style={[styles.sectionTitle, { marginTop: 30 }]}>SUPPORT THE DEVELOPER</Text>
        <View style={styles.supportCard}>
          <View style={styles.supportHeader}>
            <Coffee color={NEON_GREEN} size={20} />
            <Text style={styles.supportTitle}>BUY US A COFFEE</Text>
          </View>
          
          <TouchableOpacity style={styles.paymentMethod} onPress={() => copyToClipboard('0014969888', 'GTBank')}>
            <Landmark color={NEON_GREEN} size={18} />
            <View style={{ flex: 1, marginLeft: 12 }}>
              <Text style={styles.payName}>Guaranty Trust Bank</Text>
              <Text style={styles.payVal}>0014969888</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.paymentMethod} onPress={() => copyToClipboard('TLvcSjMUeDMmmGF1NXpx3pKxdSXdaygrS9', 'USDT Address')}>
            <Wallet color="#888" size={18} />
            <View style={{ flex: 1, marginLeft: 12 }}>
              <Text style={styles.payName}>USDT (TRC20)</Text>
              <Text style={styles.payVal} numberOfLines={1}>TLvcSjMUeDMmmGF1NXpx3pKxdSXdaygrS9</Text>
            </View>
          </TouchableOpacity>

          <Text style={styles.holderName}>Account Holder: Olatunji Oluwadare</Text>
        </View>

        <View style={styles.footer}>
          <ShieldCheck color="#222" size={16} />
          <Text style={styles.versionText}>Neon-Stream v1.0.4 - Lagos Build</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  header: { padding: 20, borderBottomWidth: 1, borderBottomColor: '#111' },
  headerTitle: { color: '#fff', fontSize: 16, fontWeight: '900', textAlign: 'center', letterSpacing: 2 },
  scrollContent: { padding: 20 },
  sectionTitle: { color: NEON_GREEN, fontSize: 11, fontWeight: 'bold', marginBottom: 15, letterSpacing: 1 },
  settingRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#080808', padding: 15, borderRadius: 12 },
  settingLabel: { color: '#fff', fontSize: 14, fontWeight: 'bold' },
  settingSub: { color: '#444', fontSize: 11, marginTop: 2 },
  supportCard: { backgroundColor: '#080808', borderRadius: 15, padding: 20, borderWidth: 1, borderColor: '#111' },
  supportHeader: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 15 },
  supportTitle: { color: '#fff', fontSize: 16, fontWeight: '900' },
  paymentMethod: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#000', padding: 12, borderRadius: 10, marginBottom: 10, borderLeftWidth: 3, borderLeftColor: NEON_GREEN },
  payName: { color: '#efefef', fontSize: 13, fontWeight: 'bold' },
  payVal: { color: '#444', fontSize: 11, marginTop: 2 },
  holderName: { color: '#333', fontSize: 10, textAlign: 'center', marginTop: 10, textTransform: 'uppercase' },
  footer: { marginTop: 40, alignItems: 'center', opacity: 0.5, gap: 5 },
  versionText: { color: '#222', fontSize: 10, fontWeight: 'bold' }
});