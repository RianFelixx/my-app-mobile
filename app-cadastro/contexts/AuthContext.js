import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useToast } from '../components/Toast';

const AuthContext = createContext();

export function useAuth() {
    return useContext(AuthContext);
}

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const { showToast } = useToast();

    useEffect(() => {
        loadStoredUser();
    }, []);

    const loadStoredUser = async () => {
        try {
            const storedUser = await AsyncStorage.getItem('@user');
            if (storedUser) {
                setUser(JSON.parse(storedUser));
            }
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    const login = async (email, password) => {
        try {
            const accountsStr = await AsyncStorage.getItem('@accounts');
            const accounts = accountsStr ? JSON.parse(accountsStr) : [];

            const account = accounts.find(acc => acc.email === email && acc.password === password);

            if (account) {
                setUser(account);
                await AsyncStorage.setItem('@user', JSON.stringify(account));
                showToast('Login realizado com sucesso!', 'success');
                return true;
            } else {
                showToast('E-mail ou senha incorretos!', 'error');
                return false;
            }
        } catch (e) {
            showToast('Erro ao fazer login.', 'error');
            return false;
        }
    };

    const register = async (nome, email, password) => {
        try {
            const accountsStr = await AsyncStorage.getItem('@accounts');
            const accounts = accountsStr ? JSON.parse(accountsStr) : [];

            const emailExists = accounts.some(acc => acc.email === email);
            if (emailExists) {
                showToast('Este e-mail já está em uso.', 'error');
                return false;
            }

            const newAccount = { nome, email, password };
            accounts.push(newAccount);
            await AsyncStorage.setItem('@accounts', JSON.stringify(accounts));

            setUser(newAccount);
            await AsyncStorage.setItem('@user', JSON.stringify(newAccount));

            showToast('Conta criada com sucesso!', 'success');
            return true;
        } catch (e) {
            showToast('Erro ao criar conta.', 'error');
            return false;
        }
    };

    const logout = async () => {
        try {
            await AsyncStorage.removeItem('@user');
            setUser(null);
            showToast('Você encerrou a sessão.', 'info');
        } catch (e) {
            console.error(e);
        }
    };

    return (
        <AuthContext.Provider value={{ user, loading, login, register, logout }}>
            {children}
        </AuthContext.Provider>
    );
}
