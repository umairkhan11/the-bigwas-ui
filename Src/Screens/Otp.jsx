import React, { useRef } from 'react';
import { 
  StyleSheet, 
  Text, 
  TouchableOpacity, 
  View, 
  TextInput, 
  Dimensions 
} from 'react-native';

const { width, height } = Dimensions.get('window');

const Otp = () => {
  const et1 = useRef(null);
  const et2 = useRef(null);
  const et3 = useRef(null);
  const et4 = useRef(null);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Verification</Text>

      <View style={styles.Cardview}>
        <Text style={styles.Veristyle}>OTP Verification</Text>

        <View style={styles.OtpView}>
          <TextInput
            ref={et1}
            style={styles.inputView}
            keyboardType="number-pad"
            maxLength={1}
            onChangeText={txt => {
              if (txt.length >= 1) et2.current.focus();
            }}
          />

          <TextInput
            ref={et2}
            style={styles.inputView}
            keyboardType="number-pad"
            maxLength={1}
            onChangeText={txt => {
              if (txt.length >= 1) et3.current.focus();
              else et1.current.focus();
            }}
          />

          <TextInput
            ref={et3}
            style={styles.inputView}
            keyboardType="number-pad"
            maxLength={1}
            onChangeText={txt => {
              if (txt.length >= 1) et4.current.focus();
              else et2.current.focus();
            }}
          />

          <TextInput
            ref={et4}
            style={styles.inputView}
            keyboardType="number-pad"
            maxLength={1}
            onChangeText={txt => {
              if (txt.length < 1) et3.current.focus();
            }}
          />
        </View>

        <TouchableOpacity style={styles.ButtonStyle}>
          <Text style={styles.ButtonText}>Continue</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.textotp}>We have sent OTP on your Email</Text>
    </View>
  );
};

export default Otp;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: width * 0.03,
    backgroundColor: '#f5f6fa',
  },
  title: {
    fontSize: width * 0.06,
    marginTop: height * 0.02,
    paddingBottom: height * 0.03,
    alignSelf: 'center',
    color: '#000',
    fontWeight: 'bold',
  },
  Cardview: {
    width: '95%',
    backgroundColor: '#E9E9E9',
    borderRadius: 18,
    alignItems: 'center',
    paddingVertical: height * 0.05,
    paddingHorizontal: width * 0.05,
    marginVertical: height * 0.03,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 6,
  },
  Veristyle: {
    fontSize: width * 0.07,
    fontWeight: '500',
    textAlign: 'center',
    marginTop: height * 0.08,
    marginBottom: height * 0.05,
  },
  OtpView: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    marginBottom: height * 0.03,
  },
  inputView: {
    width: width * 0.13, // scales proportionally
    height: height * 0.07,
    borderWidth: 0.6,
    borderRadius: 12,
    marginHorizontal: width * 0.015,
    textAlign: 'center',
    fontSize: width * 0.045,
    fontWeight: '700',
    backgroundColor: 'white',
  },
  ButtonStyle: {
    width: '100%',
    paddingVertical: height * 0.022,
    backgroundColor: '#FF5533',
    alignItems: 'center',
    borderRadius: 25,
    marginBottom: height * 0.015,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  ButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: width * 0.045,
  },
  textotp: {
    fontSize: width * 0.04,
    textAlign: 'center',
    color: '#555',
    fontWeight: '300',
    marginTop: height * 0.015,
  },
});
