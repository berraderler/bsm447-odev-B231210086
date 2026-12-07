import { useEffect, useState } from 'react';
import {
  View, Text, FlatList, Pressable, ActivityIndicator, TextInput, StyleSheet,   // YENİ: TextInput
} from 'react-native';

const API_ADRESI = 'https://dummyjson.com/quotes?limit=30&skip=30';

export default function ListeEkrani({ navigation }) {
  const [sozler, setSozler] = useState([]);
  const [yukleniyor, setYukleniyor] = useState(true);
  const [arama, setArama] = useState('');      
  const [yenileniyor, setYenileniyor] = useState(false);              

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

  async function yenile() {
    setYenileniyor(true);
    await sozleriGetir();
    setYenileniyor(false);
  }

  // YENİ: aramaya göre süzülmüş liste
  const aranan = arama.trim().toLowerCase();
  const filtreliSozler = sozler.filter(
    (soz) =>
      soz.quote.toLowerCase().includes(aranan) ||
      soz.author.toLowerCase().includes(aranan)
  );

  if (yukleniyor) {
    return (
      <View style={styles.orta}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <View style={styles.kap}>                                     
      <TextInput                                                 
        style={styles.arama}
        placeholder="Söz ya da yazar ara..."
        value={arama}
        onChangeText={setArama}
        autoCorrect={false}
        autoCapitalize="none"
        clearButtonMode="while-editing"
      />

      <FlatList
        data={filtreliSozler}                                    
        keyExtractor={(item) => item.id.toString()}
        refreshing={yenileniyor}
onRefresh={yenile}
        renderItem={({ item }) => (
          <Pressable
            style={styles.satir}
          onPress={() => navigation.navigate('Detay', { soz: item, tumSozler: sozler })}
          >
            <Text style={styles.soz} numberOfLines={2}>{item.quote}</Text>
            <Text style={styles.yazar}>{item.author}</Text>
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  kap: { flex: 1 },                                               // YENİ
  orta: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  arama: {                                                        // YENİ
    margin: 12,
    padding: 10,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    fontSize: 16,
  },
  satir: { padding: 16, borderBottomWidth: 1, borderBottomColor: '#ddd' },
  soz: { fontSize: 16 },
  yazar: { marginTop: 6, color: 'gray', textAlign: 'right' },
});