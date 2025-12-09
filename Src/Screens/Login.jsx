import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Image,
  ScrollView,
  Dimensions,
} from 'react-native';
import { fonts } from '../Utills/Fonts';

// Get screen width and height
const { width, height } = Dimensions.get('window');

const LoginScreen = ({ navigation }) => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <View style={styles.container}>
      <Image
        source={require('../Images/BigWash.png')


        }
        style={styles.imgstyle}
      />

      <ScrollView contentContainerStyle={{ flexGrow: 1, paddingTop: '17%' }}>
        <View style={styles.card}>
          {/* Header */}
          <View style={styles.headerRow}>
            <View style={{ width: '75%' }}>
              <Text style={styles.title}>Login</Text>
              <Text style={styles.subtitle}>
                The Bigwash is your best laundry partner since 2004.
              </Text>
            </View>

            <Image
              source={require('../Images/Logo.png')}
              style={{
                width: width * 0.15,
                height: width * 0.20,
                resizeMode: 'cover',
              }}
            />
          </View>

          {/* Inputs */}
          <View style={styles.inputContainer}>
            <TextInput
              placeholder="Email Address"
              placeholderTextColor="#333"
              style={styles.input}
            />
            <View style={styles.passwordContainer}>
              <TextInput
                placeholder="Password"
                placeholderTextColor="#333"
                secureTextEntry={!showPassword}
                style={styles.passwordInput}
              />
              <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                <Text style={styles.showText}>
                  {showPassword ? 'Hide' : 'Show'}
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Login Button */}
          <TouchableOpacity
            style={styles.loginBtn}
            onPress={() => navigation.navigate('TabNav')}
          >
            <Text style={styles.loginText}>Login</Text>
          </TouchableOpacity>

          {/* Signup Link */}
          <Text style={styles.signupText}>
            Don’t have an account?{' '}
            <Text
              style={styles.signupLink}
              onPress={() => navigation.navigate('Singup')}
            >
              Sign Up
            </Text>
          </Text>
        </View>
      </ScrollView>
    </View>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  card: {
    alignSelf: 'center',
    width: width * 0.9,
    backgroundColor: '#E9E9E9',
    borderRadius: 15,
    padding: width * 0.07,
    elevation: 3,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: height * 0.02,
  },
  title: {
    fontSize: width * 0.07, 
    color: 'Black',
    fontFamily: 'Montserrat-Regular',



  },
  subtitle: {
    fontSize: width * 0.035,
    color: '#333',
    marginTop: height * 0.001,
    

    
  },
  inputContainer: {
   backgroundColor: '#fff',
  borderRadius: 20,
  padding: width * 0.03,
  marginVertical: height * 0.02,
  width: '100%',       
  alignSelf: 'center', 
  },
  input: {
    height: height * 0.06,
    paddingHorizontal: width * 0.04,
    fontSize: width * 0.04,
    borderBottomWidth: 0.4,
    borderBottomColor: '#CCCCCC',
    marginBottom: height * 0.015,
    fontFamily: 'Poppins-Regular',

  },
  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    height: height * 0.06,
    backgroundColor: '#fff',
    borderRadius: 10,
    paddingHorizontal: width * 0.04,
  },
  passwordInput: {
    flex: 1,
    fontSize: width * 0.04,
    color: '#7A7A7A',
    fontFamily: 'Montserrat-Medium',
  },
  showText: {
    color: '#EA5D2B',
    fontWeight: 'bold',
    fontSize: width * 0.035,
  },
  loginBtn: {
    backgroundColor: '#ea5d2b',
    borderRadius: 10,
    marginTop: height * 0.03,
    paddingVertical: height * 0.018,
  },
  loginText: {
    color: '#fff',
    textAlign: 'center',
    fontSize: width * 0.046,
    fontFamily: 'Montserrat-Medium',

  },
  signupText: {
    marginTop: height * 0.02,
    textAlign: 'center',
    color: '#9E9E9E',
    fontSize: width * 0.038,
  },
  signupLink: {
    color: '#00aaff',
    fontWeight: '400',
    fontSize: 15,

  },
  imgstyle: {
    height: '90%',
    width: '100%',
    position: 'absolute',
    bottom: 0,
    resizeMode: "cover",
  },
});
