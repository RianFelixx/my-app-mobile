import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import LoginScreen from './screens/LoginScreen';
import CadastroScreen from './screens/CadastroScreen';
import BoasVindasScreen from './screens/BoasVindasScreen';
import { AuthProvider } from './contexts/AuthContext';
import { ToastProvider } from './components/Toast';

const Stack = createNativeStackNavigator();

export default function App() {
    return (
        <ToastProvider>
            <AuthProvider>
                <NavigationContainer>
                    <Stack.Navigator
                        initialRouteName="Login"
                        screenOptions={{ headerShown: false }}
                    >
                        <Stack.Screen name="Login" component={LoginScreen} />
                        <Stack.Screen name="Cadastro" component={CadastroScreen} />
                        <Stack.Screen name="BoasVindas" component={BoasVindasScreen} />
                    </Stack.Navigator>
                </NavigationContainer>
            </AuthProvider>
        </ToastProvider>
    );
}
