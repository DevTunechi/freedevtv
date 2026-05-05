import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, ActivityIndicator, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LayoutGrid, ChevronRight } from 'lucide-react-native';
import { useRouter } from 'expo-router';
// Use legacy import to match your sync.tsx requirement
import * as FileSystem from 'expo-file-system/legacy';

const NEON_GREEN = '#39FF14';

const CATEGORIES = [
  { name: 'News', keywords: ['news', 'info', 'cnn', 'bbc', 'al jazeera'] },
  { name: 'Sports', keywords: ['sport', 'espn', 'supersport', 'football', 'racing'] },
  { name: 'Movies', keywords: ['movie', 'cinema', 'action', 'hbo', 'film'] },
  { name: 'Religion', keywords: ['religion', 'church', 'islam', 'god', 'bible', 'quran'] },
  { name: 'Documentary', keywords: ['doc', 'discovery', 'nature', 'history'] },
  { name: 'Music', keywords: ['music', 'mtv', 'trace', 'vocal', 'radio'] },
  { name: 'Lifestyle', keywords: ['life', 'fashion', 'style', 'travel'] },
  { name: 'Food', keywords: ['food', 'cook', 'kitchen', 'recipe'] },
];

export default function CategoriesScreen() {
  const router = useRouter(); // Initialize the router
  const [counts, setCounts] = useState<{ [key: string]: number }>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const processCategories = async () => {
      try {
        const docDir = FileSystem.documentDirectory;
        const filePath = `${docDir}channels.json`;
        
        const info = await FileSystem.getInfoAsync(filePath);
        if (info.exists) {
          const content = await FileSystem.readAsStringAsync(filePath);
          const channels = JSON.parse(content);
          
          const newCounts: { [key: string]: number } = {};
          
          // Optimization: Lowercase once outside the loop
          const lowerCaseChannels = channels.map((ch: any) => ({
            ...ch,
            lowName: ch.name.toLowerCase()
          }));

          CATEGORIES.forEach(cat => {
            newCounts[cat.name] = lowerCaseChannels.filter((ch: any) => 
              cat.keywords.some(k => ch.lowName.includes(k))
            ).length;
          });
          setCounts(newCounts);
        }
      } catch (e) {
        console.error("Category Error:", e);
      } finally {
        setLoading(false);
      }
    };
    processCategories();
  }, []);

  // FIXED: Implementation of the click handler
  const handleCategoryPress = (categoryName: string) => {
    router.push({
      pathname: "/", 
      params: { category: categoryName }
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <LayoutGrid color={NEON_GREEN} size={24} />
        <Text style={styles.headerTitle}>CATEGORIES</Text>
      </View>

      {loading ? (
        <View style={styles.loaderContainer}>
          <ActivityIndicator color={NEON_GREEN} size="large" />
          <Text style={styles.loaderText}>Sorting 13,000+ Channels...</Text>
        </View>
      ) : (
        <ScrollView contentContainerStyle={{ paddingBottom: 100 }}>
          {CATEGORIES.map((cat) => (
            <TouchableOpacity 
              key={cat.name}
              onPress={() => handleCategoryPress(cat.name)}
              style={styles.catCard}
              activeOpacity={0.7}
            >
              <View style={{ flex: 1 }}>
                <Text style={styles.catName}>{cat.name}</Text>
                <Text style={styles.catCount}>{counts[cat.name] || 0} channels</Text>
              </View>
              <ChevronRight color={NEON_GREEN} size={20} />
            </TouchableOpacity>
          ))}
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#000' 
  },
  header: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    padding: 25, 
    gap: 12 
  },
  headerTitle: { 
    color: '#fff', 
    fontSize: 22, 
    fontWeight: '900' 
  },
  catCard: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'space-between', 
    padding: 22, 
    marginHorizontal: 20, 
    backgroundColor: '#080808', 
    marginBottom: 12, 
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#1a1a1a'
  },
  catName: { 
    color: '#fff', 
    fontSize: 16, 
    fontWeight: 'bold' 
  },
  catCount: { 
    color: NEON_GREEN, 
    fontSize: 11, 
    marginTop: 4 
  },
  loaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  loaderText: {
    color: '#666',
    marginTop: 10,
    fontSize: 12
  }
});