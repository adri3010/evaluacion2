import React from 'react'
import { Image } from 'react-native'
import { styles } from '../theme/apptheme'

export const Pantalla3Screen = () => {
  return (
  <Image
                style={styles.img}
                source={{
                    uri: 'https://www.dodmagazine.es/wp-content/uploads/2023/07/iron-man-marvel-1200x900.jpg'
                }}
            />
  )
}


