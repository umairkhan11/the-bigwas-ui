import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';

const { width, height } = Dimensions.get('window');

const OrderSuccessScreen = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <Ionicons name="checkmark-circle" size={80} color="#E65425" />
      <Text style={styles.successText}>Order placed successfully!</Text>
      <Text style={styles.orderId}>Order ID: 123456</Text>

      <TouchableOpacity 
        style={styles.button} 
        onPress={() => {
          // Navigate to new order screen or reset
          navigation.navigate('Login'); // replace with your screen name
        }}
      >
        <Text style={styles.buttonText}>Place New Order</Text>
      </TouchableOpacity>
    </View>
  );
};

export default OrderSuccessScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  successText: {
    marginTop: 20,
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    textAlign: 'center',
  },
  orderId: {
    marginTop: 10,
    fontSize: 16,
    color: '#555',
    fontWeight: '500',
    textAlign: 'center',
  },
  button: {
    marginTop: 30,
    backgroundColor: '#E65425',
    paddingVertical:18,
    paddingHorizontal: 40,
    borderRadius: 14,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
