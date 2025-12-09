import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  Dimensions,
  TouchableOpacity,
  TextInput,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';

const { width, height } = Dimensions.get('window');

const CheckOut = ({ navigation }) => {
  const [text, setText] = useState('');
  const maxLength = 2000;

  return (
    <View style={styles.safe}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.MainView}>
          <View style={styles.Header}>
            <TouchableOpacity
              style={styles.backbtnn}
              onPress={() => navigation.goBack()}
            >
              <Ionicons name="arrow-back" size={24} color="#000" />
            </TouchableOpacity>
            <Text style={styles.Textslct}>Cart</Text>
          </View>

          <View style={styles.orderView}>
            <Text style={styles.OrderStyle}>Order Instructions</Text>
          </View>

          <View style={styles.instruction}>
            <TextInput
              style={styles.input}
              placeholder="Write something..."
              multiline
              value={text}
              onChangeText={setText}
              maxLength={maxLength}
              placeholderTextColor={'#333'}
            />
            <Text style={styles.counterText}>
              {text.length}/{maxLength}
            </Text>
          </View>

          <View style={styles.YourCart}>
            <Text style={styles.CartText}>Your Cart</Text>
          </View>

          <View style={styles.yurCartView}>
            <View style={styles.row}>
              <Text style={styles.itemText}>1-5+5 Men Shirts (x£B)</Text>
              <Text style={styles.priceText}>8.00</Text>
            </View>
            <View style={styles.row}>
              <Text style={styles.itemText}>
                1-5+5 Men Shirts (Premium Quality) (x11)
              </Text>
              <Text style={styles.priceText}>£11.00</Text>
            </View>
            <View style={styles.row}>
              <Text style={styles.itemText}>Sub-Total</Text>
              <Text style={styles.priceText}>19.00</Text>
            </View>
            <View style={styles.row}>
              <Text style={[styles.itemText, { fontWeight: '800' }]}>
                Total Amount Due
              </Text>
              <Text style={[styles.priceText, { fontWeight: '800' }]}>
                £19.00
              </Text>
            </View>
          </View>
          <View style={{ marginTop: 20 }}>
            <Text style={styles.PromoTxt}>Promo Code</Text>
          </View>
          <View style={styles.promoView}>
            <TextInput
              placeholder="Promo2025"
              style={styles.inputPromo}
              placeholderTextColor="#555"
            />
            <TouchableOpacity style={styles.OpacityBtn}>
              <Text style={styles.ApplyTxt}>Apply</Text>
            </TouchableOpacity>
          </View>

         
        </View>
      </KeyboardAvoidingView>
       <View style={{ width: '100%', }}>
            <TouchableOpacity
              style={styles.ConnatinCheck}
              onPress={() => navigation.navigate('OrderDetailScreen')}
            >
              <Text style={styles.checkoutText}>Checkout</Text>
            </TouchableOpacity>
          </View>
    </View>
  );
};

export default CheckOut;

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#FFF',
  },
  MainView: {
    flex: 1,
    backgroundColor: '#FFF',
    paddingVertical: 10,
    paddingHorizontal: 13,
  },
  Header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    marginBottom: 5,
  },
  backbtnn: {
    height: width * 0.1,
    width: width * 0.1,
    borderRadius: (width * 0.1),
    borderWidth: 1,
    borderColor: '#4D4D4D',
    alignItems: 'center',
    justifyContent: 'center',
  },
  Textslct: {
    fontSize: width * 0.055,
    color: '#202020',
    marginLeft: 100,
    alignSelf: 'center',
    fontFamily: 'Montserrat-Medium',
  },
  orderView: {
    marginTop: 10,
    marginBottom: 5,

  },
  OrderStyle: {
    fontSize: 18,
    color: 'black',
    fontFamily: 'Poppins-Regular',
  },
  instruction: {
    height: height * 0.22,
    backgroundColor: '#E9E9E9',
    borderRadius: 22,
    padding: 12,


  
  },
  input: {
    flex: 1,
    textAlignVertical: 'top',
    fontSize: 15,
    color: '#000',
  },
  counterText: {
    textAlign: 'right',
    color: '#555',
    fontSize: 13,
    marginTop: 2,
  },
  YourCart: {
    marginTop: 20,
  },
  CartText: {
    fontSize: 18,
    color: 'black',
    fontFamily: 'Poppins-Regular',

  },
  yurCartView: {
    backgroundColor: '#E9E9E9',
    borderRadius: 14,
    padding: 20,
    height: 160,
    marginTop: 5,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 4,
  },
  itemText: {
    fontSize: 15,
    color: '#333',
    flexShrink: 1,
  },
  priceText: {
    fontSize: 14,
    color: '#000',
  },
  PromoTxt: {
    fontSize: 18,
    color: '#333',
    marginTop: 8,
        fontFamily: 'Montserrat-Medium',

  },
  promoView: {
    flexDirection: 'row',
    backgroundColor: '#E9E9E9',
    borderRadius: 12,
    height: 55,
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 5,
  },
  inputPromo: {
    flex: 1,
    paddingHorizontal: 15,
    fontSize: 15,
    color: '#131313',
  },
  OpacityBtn: {
    width: '30%',
    backgroundColor: '#049EBC',
    borderTopRightRadius: 10,
    borderBottomRightRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
  },
  ApplyTxt: {
    color: 'white',
    fontSize: 15,
    fontWeight: '600',
    fontFamily: 'Poppins-Regular',
  },
  ConnatinCheck: {
    backgroundColor: '#E65425',
    padding: 15,
    borderRadius: 15,
    alignItems: 'center',
    marginTop: 85,
    position: "absolute",
    bottom: 20,
    width: "95%",
alignSelf: "center",


  },
  checkoutText: {
    fontSize: 17,
    color: '#fff',
    fontFamily: 'Poppins-Regular',
  },
});
