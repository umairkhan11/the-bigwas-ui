import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  Image,
  Dimensions,
  ScrollView,
} from 'react-native';

const { width, height } = Dimensions.get('window');

const Signup = ({ navigation }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={{ flexGrow: 1, justifyContent: 'center' }}
      >
        <View style={styles.card}>
          {/* Header */}
          <View style={styles.headerRow}>
            <View style={{ width: '75%' }}>
              <Text style={styles.title}>Sign Up</Text>
              <Text style={styles.subTitle}>
                The Bigwash is your best laundry partner since 2004.
              </Text>
            </View>

            <View style={styles.logoContainer}>
              <Image
                source={require('../Images/Logo.png')}
                style={styles.logo}
                resizeMode="contain"
              />
            </View>
          </View>

          {/* Subtitle */}

          {/* Input Section */}
          <View style={styles.inputBox}>
            <View style={styles.inputInner}>
              <TextInput placeholder="First Name" style={styles.input} />
              <TextInput placeholder="Last Name" style={styles.input} />
              <TextInput placeholder="Contact" style={styles.input} />
              <TextInput placeholder="Address" style={styles.input} />
              <TextInput
                placeholder="Email Address"
                keyboardType="email-address"
                style={styles.input}
              />

              <View style={styles.passwordWrapper}>
                <TextInput
                  placeholder="Password"
                  secureTextEntry={!showPassword}
                  style={styles.passwordInput}
                />
                <TouchableOpacity
                  onPress={() => setShowPassword(!showPassword)}
                >
                  <Text style={styles.showText}>
                    {showPassword ? 'Hide' : 'Show'}
                  </Text>
                </TouchableOpacity>
              </View>

              <View style={styles.passwordWrapper}>
                <TextInput
                  placeholder="Confirm Password"
                  secureTextEntry={!showConfirmPassword}
                  style={styles.passwordInput}
                />
                <TouchableOpacity
                  onPress={() => setShowConfirmPassword(!showConfirmPassword)}
                >
                  <Text style={styles.showText}>
                    {showConfirmPassword ? 'Hide' : 'Show'}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>

          {/* Button */}
          <TouchableOpacity
            style={styles.signupButton}
            onPress={() => navigation.navigate('Login')}
          >
            <Text style={styles.signupText}>Sign Up</Text>
          </TouchableOpacity>

          {/* Bottom link */}
          <View style={styles.bottomRow}>
            <Text style={styles.loginQuestion}>Already have an account?</Text>
            <TouchableOpacity onPress={() => navigation.navigate('Login')}>
              <Text style={styles.loginLink}> Login</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default Signup;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    paddingHorizontal: width * 0.015,
    justifyContent: 'center',
  },
  card: {
    backgroundColor: '#E9E9E9',
    borderRadius: width * 0.06,
    paddingVertical: height * 0.012,
    paddingHorizontal: width * 0.04,
    width: '95%',
    maxWidth: 430,
    minHeight: '90%',
    alignSelf: 'center',
  },

  /* Header */
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  title: {
    flex: 1,
    fontSize: width * 0.08,
    fontFamily: 'Manrope-Medium',
    marginTop: 20,
  },
  logoContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    width: width * 0.18,
    height: width * 0.2,
  },

  subTitle: {
    fontSize: width * 0.04,
    color: '#555',
    marginTop: height * 0.001,
    marginBottom: height * 0.03,
  },

  /* Input container */
  inputBox: {
    backgroundColor: 'white',
    borderRadius: width * 0.05,
    paddingVertical: width * 0.025,
    marginBottom: height * 0.012,
    alignItems: 'center',
  },
  inputInner: {
    width: '90%', // reduced width of inputs
  },
  input: {
    borderBottomWidth: 0.2,
    borderBottomColor: '#dcdcdc',
    fontSize: width * 0.04,
    fontFamily: 'Montserrat-Medium',
  },

  passwordWrapper: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 0.2,
    borderBottomColor: '#dcdcdc',
  },
  passwordInput: {
    flex: 1,
    fontSize: width * 0.04,
    fontFamily: 'Montserrat-Medium',
  },
  showText: {
    color: '#d35400',
    fontSize: width * 0.035,
  },

  /* Button */
  signupButton: {
    backgroundColor: '#d35400',
    paddingVertical: height * 0.022,
    alignItems: 'center',
    borderRadius: width * 0.025,
    marginTop: height * 0.019,
    fontFamily: 'Poppins-Medium',
  },
  
  signupText: {
    color: 'white',
    fontSize: width * 0.042,
    fontFamily: 'Montserrat-Medium',
  },

  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: height * 0.03,
  },
  loginQuestion: {
    fontSize: width * 0.038,
    color: '#9B9B9B',
    fontFamily: 'Poppins-Regular',
  },
  loginLink: {
    fontSize: width * 0.04,
    color: '#2980b9',
    fontFamily: 'Poppins-Regular',
  },
});
