import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Pantalla1Screen } from '../screen/Pantalla1Screen';



import { Pantalla2Screen } from '../screen/Pantalla2Screen';
import { Pantalla3Screen } from '../screen/Pantalla3Screen';
import Pantalla4Screen from '../screen/Pantalla4Screen';
import Pantalla5Screen from '../screen/Pantalla5Screen';


export type RootStackParams = {
    Pantalla1: undefined,
    Pantalla2: undefined,
    Pantalla3: undefined,
    Pantalla4: undefined,
    Pantalla5: undefined,
};

const Stack = createNativeStackNavigator<RootStackParams>();

export const StackNavigator = () => {
    return (
        <Stack.Navigator>
            <Stack.Screen name="Pantalla1" options={{ headerShown: false }} component={Pantalla1Screen} />
            <Stack.Screen name="Pantalla2" options={{ headerShown: false }} component={Pantalla2Screen} />
            <Stack.Screen name="Pantalla3" options={{ headerShown: false }} component={Pantalla3Screen} />
            <Stack.Screen name="Pantalla4" options={{ headerShown: false }} component={Pantalla4Screen} />
            <Stack.Screen name="Pantalla5" options={{ headerShown: false }} component={Pantalla5Screen} />
        </Stack.Navigator>
    );
};