import { StyleSheet, Text, View, TextInput, TouchableOpacity, Dimensions } from 'react-native';
import React, { useState } from 'react';
import Icon from 'react-native-vector-icons/Feather';

const { width, height } = Dimensions.get('window');

const Reset = ({ navigation }) => {
  const [email, setEmail] = useState('');

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.TextReset}>Reset Password</Text>
        <Text style={styles.SubText}>
          Enter your registered email address. We'll send you instructions to reset your password.
        </Text>

        <Text style={styles.EmailText}>Email Address</Text>
        <View style={styles.inputWrapper}>
          <Icon name="mail" size={width * 0.06} color="#777" style={styles.iconStyle} />
          <TextInput
            style={styles.InputContainer}
            placeholder="wazir@gmail.com"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
          />
        </View>

        <TouchableOpacity
          style={styles.ButtonStyle}
          activeOpacity={0.8}
          onPress={() => navigation.navigate('Otp')}
        >
          <Text style={styles.ResetText}>Send Reset Link</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Reset;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F6F7FB',
    paddingHorizontal: width * 0.04,
  },

  card: {
    backgroundColor: 'white',
    width: '100%',
    borderRadius: 20,
    paddingVertical: height * 0.04,
    paddingHorizontal: width * 0.05,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 5,
    elevation: 6,
  },

  TextReset: {
    fontSize: width * 0.07,
    fontWeight: '700',
    color: '#222',
    textAlign: 'center',
    marginBottom: height * 0.01,
  },

  SubText: {
    fontSize: width * 0.035,
    color: '#666',
    textAlign: 'center',
    marginBottom: height * 0.03,
    lineHeight: height * 0.03,
  },

  EmailText: {
    fontSize: width * 0.045,
    color: '#333',
    marginBottom: height * 0.008,
    marginLeft: width * 0.01,
    fontWeight: '500',
  },

  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderColor: '#ddd',
    borderWidth: 1,
    borderRadius: 14,
    backgroundColor: '#fafafa',
    width: '100%',
    paddingHorizontal: width * 0.03,
    marginBottom: height * 0.025,
    height: height * 0.065,
  },

  iconStyle: {
    marginHorizontal: width * 0.02,
  },

  InputContainer: {
    flex: 1,
    fontSize: width * 0.045,
    color: '#000',
  },

  ButtonStyle: {
    backgroundColor: '#E85223',
    paddingVertical: height * 0.018,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 3,
  },

  ResetText: {
    color: '#fff',
    fontSize: width * 0.045,
    fontWeight: '600',
  },
});
