import React, { useState, useMemo, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TextInput, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Search as SearchIcon, Play, X } from 'lucide-react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const NEON_GREEN = '#39FF14';
const STORAGE_KEY = '@freedevtv_storage_v6';

export default function SearchScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [allChannels, setAllChannels] = useState<Array<{ id: string; name: string; group: string; logo?: string }>>([]);

  useEffect(() => {
    const loadData = async () => {
      const cached = await AsyncStorage.getItem(STORAGE_KEY);
      if (cached) setAllChannels(JSON.parse(cached));
    };
    loadData();
  }, []);

  const results = useMemo(() => {
    if (!searchQuery.trim()) return [];
    return allChannels
      .filter(c => c.name.toLowerCase().includes(searchQuery.toLowerCase()))
      .slice(0, 50); // Limit results for speed
  }, [searchQuery, allChannels]);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.searchHeader}>
        <View style={styles.inputWrapper}>
          <SearchIcon color={NEON_GREEN} size={20} />
          <TextInput
            style={styles.input}
            placeholder="Search 13k+ channels..."
            placeholderTextColor="#444"
            value={searchQuery}
            onChangeText={setSearchQuery}
            autoFocus
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <X color="#444" size={20} />
            </TouchableOpacity>
          )}
        </View>
      </View>

      <FlatList
        data={results}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={() => (
          <View style={styles.empty}>
            <Text style={styles.emptyText}>
              {searchQuery ? "No channels found" : "Type to start searching"}
            </Text>
          </View>
        )}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.card}>
            <View style={styles.logoWrap}>
              {item.logo ? <Image source={{ uri: item.logo }} style={styles.logo} /> : <Play color={NEON_GREEN} size={12} />}
            </View>
            <View>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.group}>{item.group}</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  searchHeader: { padding: 20 },
  inputWrapper: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#111', borderRadius: 15, paddingHorizontal: 15, height: 55, borderWidth: 1, borderColor: '#222' },
  input: { flex: 1, color: '#fff', marginLeft: 10, fontSize: 16 },
  card: { flexDirection: 'row', alignItems: 'center', padding: 15, borderBottomWidth: 1, borderBottomColor: '#111', gap: 15 },
  logoWrap: { width: 40, height: 40, backgroundColor: '#080808', borderRadius: 8, justifyContent: 'center', alignItems: 'center' },
  logo: { width: '80%', height: '80%' },
  name: { color: '#fff', fontWeight: 'bold' },
  group: { color: '#444', fontSize: 10, textTransform: 'uppercase', marginTop: 2 },
  empty: { marginTop: 100, alignItems: 'center' },
  emptyText: { color: '#222', fontWeight: 'bold', letterSpacing: 1 }
});