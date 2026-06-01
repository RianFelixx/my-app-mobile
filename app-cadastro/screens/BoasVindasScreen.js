import React from 'react';
import { View, Text, TouchableOpacity, SafeAreaView } from 'react-native';
import styles from './BoasVindasScreenStyles';
import { useAuth } from '../contexts/AuthContext';

export default function BoasVindasScreen({ navigation }) {
    const { user, logout } = useAuth();
    const nome = user ? user.nome : 'Usuário';

    const resetToLogin = async () => {
        await logout();
        navigation.reset({
            index: 0,
            routes: [{ name: 'Login' }],
        });
    };

    const irParaInicio = () => {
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

                <TouchableOpacity style={styles.buttonPrimary} onPress={irParaInicio}>
                    <Text style={styles.buttonPrimaryText}>Ir para o início</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.buttonSecondary} onPress={resetToLogin}>
                    <Text style={styles.buttonSecondaryText}>Sair</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}


