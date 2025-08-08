import React from 'react'
import { styles } from '../theme/apptheme'
 
import {   TouchableOpacity, View } from 'react-native'
 
 
import { RootStackParams } from '../navigator/StackNavigator';
 
 
 
import { TitleComponent } from '../components/TitleComponent';
import { ButtonComponent } from '../components/ButtonComponent';
 
 
import { StackScreenProps } from '@react-navigation/stack';
 
type Props = StackScreenProps<RootStackParams, 'Pantalla1'>;
 
 
 
 
export const Pantalla1Screen = ({ navigation }: Props) => {
    return (
        <View style={styles.container}>
            <View style={styles.titlecontainer}>
 
                <TitleComponent title='Bienvenidos '/>
                 
             
            </View>
         
            <View style={styles.MenubottonContainer}>
                <TouchableOpacity style={styles.btnEstilo1} onPress={() => navigation.navigate('Pantalla2')}>
                    <ButtonComponent title='IMAGEN 1 '/>
                </TouchableOpacity>
 
                   <TouchableOpacity style={styles.btnEstilo2} onPress={() => navigation.navigate('Pantalla3')}>
                    <ButtonComponent title='IMAGEN 2 '/>
                </TouchableOpacity>
               
                   <TouchableOpacity style={styles.btnEstilo3} onPress={() => navigation.navigate('Pantalla4')}>
                    <ButtonComponent title='>= '/>
                </TouchableOpacity>
               
                   <TouchableOpacity style={styles.btnEstilo4} onPress={() => navigation.navigate('Pantalla5')}>
                    <ButtonComponent title='<='/>
                </TouchableOpacity>
            </View>
        </View>
    )
}

export default Pantalla1Screen;