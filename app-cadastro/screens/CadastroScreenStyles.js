import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#fff',
    },
    container: {
        flex: 1,
    },
    scrollContent: {
        padding: 24,
        flexGrow: 1,
        justifyContent: 'center',
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#3B6D11',
        marginBottom: 32,
        textAlign: 'center',
    },
    input: {
        borderWidth: 1,
        borderColor: '#bbb',
        borderRadius: 4,
        padding: 12,
        marginBottom: 16,
        fontSize: 16,
    },
    errorContainer: {
        backgroundColor: '#FAEEDA',
        padding: 12,
        borderRadius: 4,
        marginBottom: 16,
    },
    errorText: {
        color: '#854F0B',
        fontSize: 14,
    },
    button: {
        backgroundColor: '#3B6D11',
        padding: 16,
        borderRadius: 4,
        alignItems: 'center',
        marginBottom: 24,
        marginTop: 8,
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
