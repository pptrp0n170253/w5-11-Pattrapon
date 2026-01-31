import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native'
import { useState, useEffect } from 'react'
import AsyncStorage from '@react-native-async-storage/async-storage'

type Snack = {
    snackName: string,
    snackPrice: string
}

export default function Home(){

    const [allSnack, setAllSnack] = useState<Snack[]>([])

    useEffect(()=>{
        loadSnack()
    }, [allSnack])

    async function loadSnack(){
        const data = await AsyncStorage.getItem("snack")
        if(data != null){
            setAllSnack(JSON.parse(data))
        }
    }

    async function removeSnack(index: number) {
        const newsnack = allSnack.filter((_, i) => i != index)
        setAllSnack(newsnack)
        await AsyncStorage.setItem("snack", JSON.stringify(newsnack))
    }

    return(
        <View style={styles.container}>
            <Text style={styles.title}>หน้าแรก</Text>

            <FlatList
                data={allSnack}
                keyExtractor={(_, i) => i.toString()}
                renderItem={({ item, index }) => (
                    <View style={styles.card}>
                        <Text style={styles.text}>ชื่อ : {item.snackName}</Text>
                        <Text style={styles.text}>ราคา : {item.snackPrice}</Text>

                        <TouchableOpacity 
                            style={styles.deleteBtn}
                            onPress={() => removeSnack(index)}
                        >
                            <Text style={styles.deleteText}>ลบ</Text>
                        </TouchableOpacity>
                    </View>
                )}
            />
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 16,
        backgroundColor: '#F5F5F5'
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 16
    },
    card: {
        backgroundColor: '#FFFFFF',
        padding: 16,
        borderRadius: 10,
        marginBottom: 12,
        elevation: 3
    },
    text: {
        fontSize: 16,
        marginBottom: 6
    },
    deleteBtn: {
        marginTop: 10,
        backgroundColor: '#FF4D4D',
        paddingVertical: 8,
        borderRadius: 6,
        alignItems: 'center'
    },
    deleteText: {
        color: '#FFFFFF',
        fontWeight: 'bold'
    }
})
