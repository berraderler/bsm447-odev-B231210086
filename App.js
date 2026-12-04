import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import{createBottomTabNavigator} from '@react-navigation/bottom-tabs';

import ListeEkrani from './src/screens/ListeEkrani';
import DetayEkrani from './src/screens/DetayEkrani';
import ProfilEkrani from './src/screens/ProfilEkrani';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function Sekmeler() {
  return(
    <Tab.Navigator>
      <Tab.Screen name="Liste" component={ListeEkrani} options={{ title: 'Sözler' }} /> 
      <Tab.Screen name="Kaydedilenler" component={KaydedilenlerEkrani} />
    </Tab.Navigator>  

  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Sekmeler" component={Sekmeler} options={{ headerShown: false }} />
        <Stack.Screen name="Detay" component={DetayEkrani} options={{ title: 'Söz' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}