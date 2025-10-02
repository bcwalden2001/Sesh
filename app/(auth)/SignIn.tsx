import React, { useState, FC } from 'react';
import {
    SafeAreaView,
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    Alert,
} from 'react-native';
//import Icon from 'react-native-vector-icons/Feather';

const SignInScreen: FC = () => {

    const [email, setEmail] = useState<string>('');
    const [password, setPassword] = useState<string>('');
    const [isPasswordVisible, setIsPasswordVisible] = useState<boolean>(false);

    const handleSignIn = (): void => {
        if (!email.trim() || !password.trim()) {
            Alert.alert('Validation Error', 'Please enter both email and password.');
            return;
        }

        console.log({ email, password });
        Alert.alert('Signing In...', `Email: ${email}`);
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.formContainer}>
                <Text style={styles.title}>Sign In</Text>

                {/* Email Input */}
                <View style={styles.inputWrapper}>
                    <TextInput
                        style={styles.input}
                        placeholder="email"
                        placeholderTextColor="#888"
                        value={email}
                        onChangeText={setEmail}
                        keyboardType="email-address"
                        autoCapitalize="none"
                    />
                </View>

                {/* Password Input */}
                <View style={styles.inputWrapper}>
                    <TextInput
                        style={styles.input}
                        placeholder="password"
                        placeholderTextColor="#888"
                        value={password}
                        onChangeText={setPassword}
                        secureTextEntry={!isPasswordVisible} // Hide or show password
                    />
                    <TouchableOpacity onPress={() => setIsPasswordVisible(!isPasswordVisible)}>
                        {/*<Icon*/}
                        {/*    name={isPasswordVisible ? 'eye' : 'eye-off'}*/}
                        {/*    size={22}*/}
                        {/*    color="#888"*/}
                        {/*    style={styles.icon}*/}
                        {/*/>*/}
                    </TouchableOpacity>
                </View>

                {/* Sign In Button */}
                <TouchableOpacity style={styles.button} onPress={handleSignIn}>
                    <Text style={styles.buttonText}>Sign In</Text>
                </TouchableOpacity>

                {/* Bottom Links */}
                <View style={styles.linksContainer}>
                    <TouchableOpacity>
                        <Text style={styles.linkText}>Forgot password?</Text>
                    </TouchableOpacity>
                    <TouchableOpacity>
                        <Text style={[styles.linkText, styles.createAccountText]}>CREATE ACCOUNT</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFFFFF',
        justifyContent: 'center',
        paddingHorizontal: 20,
    },
    formContainer: {
        width: '100%',
    },
    title: {
        fontSize: 40,
        fontWeight: 'bold',
        color: '#000000',
        marginBottom: 40,
        textAlign: 'left',
    },
    inputWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F7F7F7',
        borderWidth: 1,
        borderColor: '#E0E0E0',
        borderRadius: 8,
        marginBottom: 15,
    },
    input: {
        flex: 1,
        padding: 15,
        fontSize: 16,
        color: '#333',
    },
    icon: {
        paddingHorizontal: 15,
    },
    button: {
        backgroundColor: '#3461FD',
        paddingVertical: 18,
        borderRadius: 8,
        alignItems: 'center',
        marginTop: 20,
        marginBottom: 30,
    },
    buttonText: {
        color: '#FFFFFF',
        fontSize: 18,
        fontWeight: 'bold',
    },
    linksContainer: {
        alignItems: 'center',
    },
    linkText: {
        color: '#888',
        fontSize: 14,
        marginBottom: 20,
    },
    createAccountText: {
        color: '#333',
        fontWeight: 'bold',
    },
});

export default SignInScreen;