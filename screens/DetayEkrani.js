import { ScrollView, Text, Pressable, StyleSheet } from 'react-native';

export default function DetayEkrani({ route, navigation }) {
  const { soz, tumSozler = [] } = route.params;

  const digerSozler = tumSozler.filter(
    (s) => s.author === soz.author && s.id !== soz.id
  );

  return (
    <ScrollView contentContainerStyle={styles.kap}>
      <Text style={styles.soz}>“{soz.quote}”</Text>
      <Text style={styles.yazar}>— {soz.author}</Text>

      <Text style={styles.baslik}>Yazarın diğer sözleri</Text>

      {digerSozler.length === 0 ? (
        <Text style={styles.bos}>Listede bu yazarın başka sözü yok.</Text>
      ) : (
        digerSozler.map((s) => (
          <Pressable
            key={s.id}
            style={styles.digerSatir}
            onPress={() => navigation.push('Detay', { soz: s, tumSozler })}
          >
            <Text>{s.quote}</Text>
          </Pressable>
        ))
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  kap: { padding: 20 },
  soz: { fontSize: 20, fontStyle: 'italic', marginBottom: 12 },
  yazar: { fontSize: 16, textAlign: 'right', marginBottom: 24 },
  baslik: { fontSize: 16, fontWeight: 'bold', marginBottom: 8 },
  bos: { color: 'gray' },
  digerSatir: { padding: 12, backgroundColor: '#f2f2f2', borderRadius: 8, marginBottom: 8 },
});