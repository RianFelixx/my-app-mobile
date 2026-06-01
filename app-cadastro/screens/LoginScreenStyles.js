import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#fff',
    },
    container: {
        flex: 1,
        padding: 24,
        justifyContent: 'center',
    },
    logoContainer: {
        alignSelf: 'center',
        width: 120,
        height: 120,
        backgroundColor: '#dcedc8',
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 60,
        marginBottom: 48,
    },
    logoText: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#3B6D11',
    },
    formContainer: {
        width: '100%',
    },
    input: {
        borderWidth: 1,
        borderColor: '#bbb',
        borderRadius: 4,
        padding: 12,
        marginBottom: 16,
        fontSize: 16,
    },
    errorText: {
        color: 'red',
        marginBottom: 16,
        fontSize: 14,
    },
    button: {
        backgroundColor: '#3B6D11',
        padding: 16,
        borderRadius: 4,
        alignItems: 'center',
        marginBottom: 24,
    },
    buttonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },
    linkButton: {
        alignItems: 'center',
    },
    linkText: {
        color: '#3B6D11',
        fontSize: 16,
        fontWeight: 'bold',
    },
});

export default styles;
