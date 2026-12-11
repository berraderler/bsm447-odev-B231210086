import { useCallback, useState } from 'react';
import { View, Text, FlatList, Pressable, StyleSheet } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { kaydedilenleriGetir } from '../depolama';

export default function KaydedilenlerEkrani({ navigation }) {
  const [kaydedilenler, setKaydedilenler] = useState([]);

  useFocusEffect(
    useCallback(() => {
      async function yukle() {
        const liste = await kaydedilenleriGetir();
        setKaydedilenler(liste);
      }
      yukle();
    }, [])
  );

  if (kaydedilenler.length === 0) {
    return (
      <View style={styles.orta}>
        <Text style={styles.bos}>Henüz kaydedilen söz yok.</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={kaydedilenler}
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
  bos: { color: 'gray', fontSize: 16 },
  satir: { padding: 16, borderBottomWidth: 1, borderBottomColor: '#ddd' },
  soz: { fontSize: 16 },
  yazar: { marginTop: 6, color: 'gray', textAlign: 'right' },
});