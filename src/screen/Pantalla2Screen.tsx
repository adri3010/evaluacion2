import React from 'react'
import { Image } from 'react-native'
import { styles } from '../theme/apptheme'


import { RootStackParams } from '../navigator/StackNavigator';
import { StackScreenProps } from '@react-navigation/stack';
type Props = StackScreenProps<RootStackParams, 'Pantalla2'>;

export const Pantalla2Screen = ({ navigation }: Props) => {
    return (

    
  <Image
                style={styles.img}
                source={{
                    uri: 'https://w0.peakpx.com/wallpaper/682/782/HD-wallpaper-iron-spiderman-spiderman-superheroes-artist-artwork-digital-art-artstation.jpg'
                }}
            />


            
  )
}
