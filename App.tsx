import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import GeneralScreen from './GeneralScreen';
import SecondPage from './SecondPage';
import ThreeScreen from './ThreeScreen';

// Типизация для навигации
export type RootStackParamList = {
  General: undefined;
  Second: undefined;
  Three: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator 
        initialRouteName="General"
        screenOptions={{
          headerShown: false, 
        }}
      >
        <Stack.Screen name="General" component={GeneralScreen} />
        <Stack.Screen name="Second" component={SecondPage} />
        <Stack.Screen name="Three" component={ThreeScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}