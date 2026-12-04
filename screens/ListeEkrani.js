import { useEffect, useState } from 'react';
import { View, Text, FlatList, Pressable, ActivityIndicator, StyleSheet } from 'react-native';

const API_ADRESI = 'https://dummyjson.com/quotes?limit=30&skip=30';

export default function ListeEkrani({ navigation }) {
  const [sozler, setSozler] = useState([]);
  const [yukleniyor, setYukleniyor] = useState(true);

  async function sozleriGetir() {
    try {
      const cevap = await fetch(API_ADRESI);
      const veri = await cevap.json();
      setSozler(veri.quotes);
    } catch (hata) {
      console.log('Veri alınamadı:', hata);
    } finally {
      setYukleniyor(false);
    }
  }

  useEffect(() => {
    sozleriGetir();
  }, []);

  if (yukleniyor) {
    return (
      <View style={styles.orta}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <FlatList
      data={sozler}
      keyExtractor={(item) => item.id.toString()}
      renderItem={({ item }) => (
        <Pressable
          style={styles.satir}
          onPress={() => navigation.navigate('Detay', { soz: item })}
        >
          <Text style={styles.soz} numberOfLines={2}>{item.quote}</Text>
          <Text style={styles.yazar}>{item.author}</Text>
        </Pressable>
      )}
    />
  );
}

const styles = StyleSheet.create({
  orta: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  satir: { padding: 16, borderBottomWidth: 1, borderBottomColor: '#ddd' },
  soz: { fontSize: 16 },
  yazar: { marginTop: 6, color: 'gray', textAlign: 'right' },
});