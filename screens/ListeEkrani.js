import { View, Text, Button, StyleSheet } from 'react-native';

export default function ListeEkrani({ navigation }) {
  const ornekSoz = { id: 31, quote: 'Bu bir deneme sözüdür.', author: 'Deneme Yazar' };

  return (
    <View style={styles.kap}>
      <Text>Liste ekranı</Text>
      <Button
        title="Detaya git"
        onPress={() => navigation.navigate('Detay', { soz: ornekSoz })}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  kap: { flex: 1, justifyContent: 'center', alignItems: 'center' },
});