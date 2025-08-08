import React from 'react'
import { StyleSheet, Text, useWindowDimensions, View } from 'react-native'


interface Props {  
    title: string;
}

export const TitleComponent = ({ title }: Props) => {
    return (
        <Text style={{...styles.title,}}>
            {title}
        </Text>
    )
}

const styles = StyleSheet.create({
    title: {
        fontSize: 35,
        fontWeight: 'bold',
        alignSelf: 'center',
        color: '#000000ff',
    }
});