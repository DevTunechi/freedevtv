import React, { useEffect, useState, useMemo } from 'react';
import { 
  View, Text, StyleSheet, FlatList, TouchableOpacity, 
  StatusBar, Image, ActivityIndicator, TextInput, Modal 
} from 'react-native';
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context';
import { Play, Tv, Database, Search, X } from 'lucide-react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useVideoPlayer, VideoView } from 'expo-video';

const NEON_GREEN = '#39FF14';
const PLAYLIST_URL = 'https://iptv-org.github.io/iptv/index.country.m3u'; 
const STORAGE_KEY = '@freedevtv_storage_v6';

interface Channel {
  id: string;
  name: string;
  group: string;
  logo: string;
  url: string;
}

export default function HomeScreen() {
  const [channels, setChannels] = useState<Channel[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedChannel, setSelectedChannel] = useState<Channel | null>(null);

  // Video Player Setup
  const player = useVideoPlayer(selectedChannel?.url || '', (p) => {
    p.loop = true;
    p.play();
  });

  useEffect(() => {
    loadInitialData();
  }, []);

  const loadInitialData = async () => {
    try {
      const cached = await AsyncStorage.getItem(STORAGE_KEY);
      if (cached) {
        const parsed: Channel[] = JSON.parse(cached);
        if (parsed.length > 0) {
          setChannels(parsed);
          setLoading(false);
          return;
        }
      }
      syncChannels();
    } catch (e) {
      syncChannels();
    }
  };

  const syncChannels = async () => {
    setLoading(true);
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 15000); // 15s timeout

    try {
      const response = await fetch(PLAYLIST_URL, {
        method: 'GET',
        headers: { 'Accept': 'text/plain' },
        signal: controller.signal
      });
      
      const text = await response.text();
      clearTimeout(timeoutId);

      const parsed = parseM3U(text);
      if (parsed.length > 0) {
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(parsed));
        setChannels(parsed);
      }
    } catch (error) {
      console.error("Sync Error:", error);
    } finally {
      setLoading(false);
    }
  };

  const parseM3U = (data: string): Channel[] => {
    const lines = data.split('\n');
    const results: Channel[] = [];
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim();
      if (line.startsWith('#EXTINF')) {
        const name = line.split(',').pop()?.trim() || "Unknown";
        const logo = line.match(/tvg-logo="([^"]*)"/)?.[1] || "";
        const group = line.match(/group-title="([^"]*)"/)?.[1] || "General";
        let url = "";
        for (let j = i + 1; j < lines.length; j++) {
          if (lines[j].trim().startsWith('http')) {
            url = lines[j].trim();
            break;
          }
        }
        if (url) results.push({ id: Math.random().toString(36).substr(2, 9), name, logo, group, url });
      }
    }
    return results;
  };

  const categories = useMemo(() => {
    const groups = new Set(channels.map(c => c.group));
    return ['All', ...Array.from(groups).sort().slice(0, 30)];
  }, [channels]);

  const filteredChannels = useMemo(() => {
    return channels.filter(c => {
      const matchesSearch = c.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCat = activeCategory === 'All' || c.group === activeCategory;
      return matchesSearch && matchesCat;
    }).slice(0, 100); 
  }, [channels, searchQuery, activeCategory]);

  if (loading) {
    return (
      <View style={[styles.container, styles.centered]}>
        <ActivityIndicator color={NEON_GREEN} size="large" />
        <Text style={styles.loadingText}>BUFFERING DATABASE...</Text>
      </View>
    );
  }

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container} edges={['top']}>
        <StatusBar barStyle="light-content" />
        
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.brand}>
            <Tv color={NEON_GREEN} size={24} />
            <Text style={styles.brandText}>FREE DEV TV</Text>
          </View>
          <TouchableOpacity onPress={syncChannels} style={styles.syncBtn}>
            <Database color={NEON_GREEN} size={14} />
            <Text style={styles.syncText}>{channels.length}</Text>
          </TouchableOpacity>
        </View>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <Search color="#444" size={18} style={styles.searchIcon} />
          <TextInput 
            style={styles.searchInput}
            placeholder="Search channels..."
            placeholderTextColor="#444"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        {/* Categories */}
        <View style={{ height: 50, marginBottom: 10 }}>
          <FlatList
            horizontal
            showsHorizontalScrollIndicator={false}
            data={categories}
            contentContainerStyle={{ paddingHorizontal: 20, gap: 8 }}
            renderItem={({ item }) => (
              <TouchableOpacity 
                onPress={() => setActiveCategory(item)}
                style={[styles.chip, activeCategory === item && styles.activeChip]}
              >
                <Text style={[styles.chipText, activeCategory === item && styles.activeChipText]}>{item}</Text>
              </TouchableOpacity>
            )}
          />
        </View>

        {/* Channel List */}
        <FlatList
          data={filteredChannels}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TouchableOpacity 
              style={styles.channelCard} 
              onPress={() => setSelectedChannel(item)}
            >
              <View style={styles.logoBox}>
                {item.logo ? <Image source={{ uri: item.logo }} style={styles.logo} /> : <Play color={NEON_GREEN} size={12} />}
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.name} numberOfLines={1}>{item.name}</Text>
                <Text style={styles.group}>{item.group}</Text>
              </View>
            </TouchableOpacity>
          )}
        />

        {/* Video Player Modal */}
        <Modal visible={!!selectedChannel} animationType="slide" transparent={false}>
          <View style={styles.playerContainer}>
            <SafeAreaView style={{ flex: 1 }}>
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle} numberOfLines={1}>{selectedChannel?.name}</Text>
                <TouchableOpacity onPress={() => setSelectedChannel(null)}>
                  <X color="white" size={30} />
                </TouchableOpacity>
              </View>
              
              <VideoView
                style={styles.video}
                player={player}
                allowsFullscreen
                allowsPictureInPicture
              />
              
              <View style={styles.playerInfo}>
                <Text style={styles.infoLabel}>STREAM SOURCE</Text>
                <Text style={styles.infoUrl} numberOfLines={2}>{selectedChannel?.url}</Text>
              </View>
            </SafeAreaView>
          </View>
        </Modal>

      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  loadingText: { color: NEON_GREEN, marginTop: 15, fontSize: 10, letterSpacing: 2 },
  header: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 20, paddingTop: 10, paddingBottom: 15, alignItems: 'center' },
  brand: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  brandText: { color: '#fff', fontSize: 20, fontWeight: '900' },
  syncBtn: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: '#111', padding: 8, borderRadius: 10 },
  syncText: { color: '#fff', fontSize: 10, fontWeight: 'bold' },
  searchContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#111', marginHorizontal: 20, marginBottom: 15, borderRadius: 12, paddingHorizontal: 12 },
  searchIcon: { marginRight: 8 },
  searchInput: { flex: 1, color: '#fff', height: 45, fontSize: 14 },
  chip: { backgroundColor: '#111', paddingHorizontal: 15, paddingVertical: 8, borderRadius: 20, justifyContent: 'center' },
  activeChip: { backgroundColor: 'rgba(57, 255, 20, 0.1)', borderWidth: 1, borderColor: NEON_GREEN },
  chipText: { color: '#444', fontSize: 12, fontWeight: 'bold' },
  activeChipText: { color: NEON_GREEN },
  channelCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#080808', marginHorizontal: 20, marginBottom: 8, padding: 12, borderRadius: 12, gap: 12, borderBottomWidth: 1, borderBottomColor: '#111' },
  logoBox: { width: 40, height: 40, backgroundColor: '#000', borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  logo: { width: '80%', height: '80%', borderRadius: 4 },
  name: { color: '#fff', fontWeight: 'bold', fontSize: 14 },
  group: { color: '#333', fontSize: 10, marginTop: 2, textTransform: 'uppercase' },
  playerContainer: { flex: 1, backgroundColor: '#000' },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20 },
  modalTitle: { color: 'white', fontSize: 18, fontWeight: 'bold', flex: 1, marginRight: 10 },
  video: { width: '100%', height: 250, backgroundColor: '#111' },
  playerInfo: { padding: 20 },
  infoLabel: { color: NEON_GREEN, fontSize: 10, fontWeight: 'bold', marginBottom: 5 },
  infoUrl: { color: '#444', fontSize: 12 }
});