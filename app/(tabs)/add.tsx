import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native'
import { useState, useEffect } from 'react'
import AsyncStorage from '@react-native-async-storage/async-storage'

export default function Add(){          

    const [name, setName] = useState("")
    const [price, setPrice] = useState("")
    const [allSnack, setAllSnack] = useState("")

    useEffect(()=>{
        loadSnack()
    }, [allSnack])

    async function loadSnack(){
        const data = await AsyncStorage.getItem("snack")
        if(data != null){
            setAllSnack(JSON.parse(data))
        }
    }

    async function addSnack() {
        const snack = {
            snackName : name,
            snackPrice : price
        }

        console.log(snack)

        const newSnack = [...allSnack, snack]
        await AsyncStorage.setItem("snack", JSON.stringify(newSnack))
        setName("")
        setPrice("")
    }

    return(
        <View style={styles.container}>
            <Text style={styles.title}>
                เพิ่มข้อมูล {name} | {price}
            </Text>
            
            <TextInput
                style={styles.input}
                placeholder="ชื่อขนม"
                value={name}
                onChangeText={setName}
            />

            <TextInput
                style={styles.input}
                placeholder="ราคา"
                value={price}
                onChangeText={setPrice}
                keyboardType="numeric"
            />

            <TouchableOpacity style={styles.button} onPress={addSnack}>
                <Text style={styles.buttonText}>บันทึกข้อมูล</Text>
            </TouchableOpacity>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F5F5F5',
        padding: 20,
        justifyContent: 'center'
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 20
    },
    input: {
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#DDD',
        borderRadius: 10,
        padding: 12,
        fontSize: 16,
        marginBottom: 15
    },
    button: {
        backgroundColor: '#4CAF50',
        paddingVertical: 12,
        borderRadius: 10,
        alignItems: 'center',
        marginTop: 10
    },
    buttonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: 'bold'
    }
})
