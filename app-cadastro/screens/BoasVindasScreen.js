import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView } from 'react-native';

export default function BoasVindasScreen({ route, navigation }) {
    const { nome } = route.params || { nome: 'Usuário' };

    const resetToLogin = () => {
        navigation.reset({
            index: 0,
            routes: [{ name: 'Login' }],
        });
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.container}>
                <View style={styles.avatar}>
                    <Text style={styles.avatarText}>:)</Text>
                </View>

                <Text style={styles.welcomeText}>Olá, {nome}!</Text>
                <Text style={styles.successText}>Cadastro realizado com sucesso.</Text>

                <TouchableOpacity style={styles.buttonPrimary} onPress={resetToLogin}>
                    <Text style={styles.buttonPrimaryText}>Ir para o início</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.buttonSecondary} onPress={resetToLogin}>
                    <Text style={styles.buttonSecondaryText}>Sair</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#fff',
    },
    container: {
        flex: 1,
        padding: 24,
        justifyContent: 'center',
        alignItems: 'center',
    },
    avatar: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: '#dcedc8',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 32,
    },
    avatarText: {
        fontSize: 32,
        color: '#3B6D11',
        fontWeight: 'bold',
    },
    welcomeText: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#3B6D11',
        marginBottom: 12,
        textAlign: 'center',
    },
    successText: {
        fontSize: 16,
        color: '#666',
        marginBottom: 48,
        textAlign: 'center',
    },
    buttonPrimary: {
        backgroundColor: '#3B6D11',
        padding: 16,
        borderRadius: 4,
        alignItems: 'center',
        width: '100%',
        marginBottom: 16,
    },
    buttonPrimaryText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },
    buttonSecondary: {
        backgroundColor: 'transparent',
        padding: 14,
        borderWidth: 2,
        borderColor: '#3B6D11',
        borderRadius: 4,
        alignItems: 'center',
        width: '100%',
    },
    buttonSecondaryText: {
        color: '#3B6D11',
        fontSize: 16,
        fontWeight: 'bold',
    },
});
