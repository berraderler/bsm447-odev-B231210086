import AsyncStorage from '@react-native-async-storage/async-storage';

const ANAHTAR = 'kaydedilenSozler';

export async function kaydedilenleriGetir() {
  try {
    const metin = await AsyncStorage.getItem(ANAHTAR);
    return metin ? JSON.parse(metin) : [];
  } catch (hata) {
    console.log('Kaydedilenler okunamadı:', hata);
    return [];
  }
}

export async function kaydedilenleriYaz(liste) {
  try {
    await AsyncStorage.setItem(ANAHTAR, JSON.stringify(liste));
  } catch (hata) {
    console.log('Kaydedilenler yazılamadı:', hata);
  }
}