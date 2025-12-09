import { StyleSheet, Dimensions } from "react-native";

const { width, height } = Dimensions.get('window');

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f6fa',
    paddingHorizontal: width * 0.025,
  },

  title: {
    fontSize: width * 0.07, // scales with screen width
    fontWeight: 'bold',
    marginBottom: height * 0.02,
  },

  InputStyle: {
    width: '100%',
    fontSize: width * 0.045, // responsive font
    color: '#000',
    borderColor: 'gray',
    borderWidth: 1,
    borderRadius: 16,
    paddingHorizontal: width * 0.05, // responsive padding
    marginBottom: height * 0.025,
    backgroundColor: 'white',
    height: height * 0.065, // responsive height
  },

  Buttonstyl: {
    width: '80%',
    backgroundColor: '#FF5533',
    paddingVertical: height * 0.018, // responsive vertical padding
    alignItems: 'center',
    borderRadius: 25,
    marginBottom: height * 0.02,
    alignSelf: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },

  ButtonText: {
    fontSize: width * 0.045, // responsive font
    fontWeight: 'bold',
    color: 'white',
  },

  RegisterContainer: {
    flexDirection: 'row',
    marginTop: height * 0.025,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: height * 0.015,
  },

  ButtonRegister: {
    marginLeft: width * 0.012,
    color: '#FF5533',
    fontWeight: 'bold',
    fontSize: width * 0.04, // responsive font
  },

  ForgotContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },

  ResetButton: {
    marginLeft: width * 0.012,
    color: '#FF5533',
    fontWeight: 'bold',
    fontSize: width * 0.05, // responsive font
  },

  ForgetText: {
    fontSize: width * 0.043, // responsive font
  },

  RegText: {
    fontSize: width * 0.043, // responsive font
  },
});
