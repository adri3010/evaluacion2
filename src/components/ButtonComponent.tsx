import React from 'react'
import { StyleSheet, Text, useWindowDimensions, View } from 'react-native'


interface Props {   
    title: string;
}

export const ButtonComponent = ({ title }: Props) => {
    return (
        <Text style={{...styles.text,}}>
            {title}
        </Text>
    )
}

const styles = StyleSheet.create({
    text: {
        color: 'white',
        fontSize: 20,
        fontWeight: 'bold',
        textAlign: 'center',
    }
});