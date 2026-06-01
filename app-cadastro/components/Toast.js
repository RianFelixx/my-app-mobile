import React, { createContext, useContext, useState, useRef } from 'react';
import { Animated, Text, StyleSheet, Platform } from 'react-native';

const ToastContext = createContext();

export function useToast() {
    return useContext(ToastContext);
}

export function ToastProvider({ children }) {
    const [toastConfig, setToastConfig] = useState(null);
    const opacity = useRef(new Animated.Value(0)).current;
    const timeoutRef = useRef(null);

    const showToast = (message, type = 'success') => {
        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
        }

        setToastConfig({ message, type });
        Animated.timing(opacity, {
            toValue: 1,
            duration: 300,
            useNativeDriver: true,
        }).start();

        timeoutRef.current = setTimeout(() => {
            hideToast();
        }, 3000);
    };

    const hideToast = () => {
        Animated.timing(opacity, {
            toValue: 0,
            duration: 300,
            useNativeDriver: true,
        }).start(() => {
            setToastConfig(null);
        });
    };

    return (
        <ToastContext.Provider value={{ showToast }}>
            {children}
            {toastConfig && (
                <Animated.View style={[styles.toastContainer, styles[toastConfig.type], { opacity }]}>
                    <Text style={styles.toastText}>{toastConfig.message}</Text>
                </Animated.View>
            )}
        </ToastContext.Provider>
    );
}

const styles = StyleSheet.create({
    toastContainer: {
        position: 'absolute',
        top: Platform.OS === 'ios' ? 60 : 40,
        left: 24,
        right: 24,
        padding: 16,
        borderRadius: 8,
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        zIndex: 9999,
    },
    success: {
        backgroundColor: '#3B6D11', // Verde escuro requesitado no projeto
    },
    error: {
        backgroundColor: '#854F0B', // Laranja escuro requesitado no projeto
    },
    info: {
        backgroundColor: '#333',
    },
    toastText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
        textAlign: 'center',
    },
});
