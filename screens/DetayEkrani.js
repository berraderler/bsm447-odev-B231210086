import { View, Text, StyleSheet } from 'react-native';

export default function DetayEkrani({ route }) {
  const { soz } = route.params;

  return (
    <View style={styles.kap}>
      <Text style={styles.soz}>{soz.quote}</Text>
      <Text style={styles.yazar}>— {soz.author}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  kap: { flex: 1, padding: 20, justifyContent: 'center' },
  soz: { fontSize: 20, fontStyle: 'italic', marginBottom: 12 },
  yazar: { fontSize: 16, textAlign: 'right' },
});