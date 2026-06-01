import React from 'react';
import { View, Text, TouchableOpacity, SafeAreaView } from 'react-native';
import styles from './BoasVindasScreenStyles';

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


