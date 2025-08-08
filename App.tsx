import React from 'react';
import { NavigationContainer } from '@react-navigation/native';

import { Pantalla2Screen } from './src/screen/Pantalla2Screen';
import Pantalla1Screen from './src/screen/Pantalla1Screen';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Pantalla3Screen } from './src/screen/Pantalla3Screen';
import Pantalla4Screen from './src/screen/Pantalla4Screen';
import Pantalla5Screen from './src/screen/Pantalla5Screen';


const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Pantalla1">
        <Stack.Screen
          name="Pantalla1"
          component={Pantalla1Screen}
          options={{ title: 'bienvenidos' }}
        />
        <Stack.Screen
          name="Pantalla2"
          component={Pantalla2Screen}
          options={{ title: 'img 1' }}
        />
      </Stack.Navigator>
      <Stack.Screen
          name="Pantalla3"
          component={Pantalla3Screen}
          options={{ title: 'img 2' }}
        />
        <Stack.Screen
          name="Pantalla4"
          component={Pantalla4Screen}
          options={{ title: '>=' }}
        />
        <Stack.Screen
          name="Pantalla5"
          component={Pantalla5Screen}
          options={{ title: '<=' }}
        />
       
        
    </NavigationContainer>
  );
}