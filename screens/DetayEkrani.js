import { useEffect, useState } from 'react';                             // YENİ
import { ScrollView, Text, Pressable, StyleSheet } from 'react-native';
import { kaydedilenleriGetir, kaydedilenleriYaz } from '../depolama';   // YENİ

export default function DetayEkrani({ route, navigation }) {
  const { soz, tumSozler = [] } = route.params;
  const [kayitli, setKayitli] = useState(false);                         // YENİ

  // YENİ: ekran açılınca bu söz kayıtlı mı diye bak
  useEffect(() => {
    async function kontrolEt() {
      const liste = await kaydedilenleriGetir();
      setKayitli(liste.some((s) => s.id === soz.id));
    }
    kontrolEt();
  }, [soz.id]);

  // YENİ: düğmeye basınca kaydet ya da çıkar
  async function kaydetVeyaCikar() {
    const liste = await kaydedilenleriGetir();
    let yeniListe;
    if (kayitli) {
      yeniListe = liste.filter((s) => s.id !== soz.id);
    } else {
      yeniListe = [...liste, soz];
    }
    await kaydedilenleriYaz(yeniListe);
    setKayitli(!kayitli);
  }

  const digerSozler = tumSozler.filter(
    (s) => s.author === soz.author && s.id !== soz.id
  );

  return (
    <ScrollView contentContainerStyle={styles.kap}>
      <Text style={styles.soz}>“{soz.quote}”</Text>
      <Text style={styles.yazar}>— {soz.author}</Text>

      {/* YENİ: kaydet düğmesi */}
      <Pressable
        style={[styles.dugme, kayitli && styles.dugmeKayitli]}
        onPress={kaydetVeyaCikar}
      >
        <Text style={styles.dugmeYazi}>
          {kayitli ? 'Kaydedilenlerden çıkar' : 'Kaydet'}
        </Text>
      </Pressable>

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
  dugme: { backgroundColor: '#2e7d32', padding: 14, borderRadius: 8, alignItems: 'center', marginBottom: 24 },  // YENİ
  dugmeKayitli: { backgroundColor: '#c62828' },                                                                    // YENİ
  dugmeYazi: { color: 'white', fontSize: 16, fontWeight: 'bold' },                                                 // YENİ
  baslik: { fontSize: 16, fontWeight: 'bold', marginBottom: 8 },
  bos: { color: 'gray' },
  digerSatir: { padding: 12, backgroundColor: '#f2f2f2', borderRadius: 8, marginBottom: 8 },
});