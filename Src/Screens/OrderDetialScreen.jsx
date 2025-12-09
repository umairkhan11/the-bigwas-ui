import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Dimensions,
  TextInput,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';

const { width } = Dimensions.get('window');

const OrderDetialScreen = ({ navigation }) => {
  const [instruction, setInstruction] = useState('');
  const [selected, setSelected] = useState('cod');

  return (
    <View style={styles.MainView}>
      {/* Header */}
      <View style={styles.Header}>
        <TouchableOpacity
          style={styles.backbtnn}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={26} color="#000" />
        </TouchableOpacity>
        <Text style={styles.Textslct}>Order Details</Text>
        <View style={{ height: 50, width: 50 }} />
      </View>

      {/* Content */}
      <View style={styles.Content}>
        {/* Invoice Details */}
        <View style={styles.invoiceDetails}>
          <View style={styles.rowBox}>
            <Text style={styles.leftText}>Invoice No:</Text>
            <Text style={styles.rightText}>TBW914760</Text>
          </View>

          <View style={styles.rowBox}>
            <Text style={styles.leftText}>Email:</Text>
            <Text style={styles.rightText}>Faizanwebsoft.com</Text>
          </View>

          <View style={styles.rowBox}>
            <Text style={styles.leftText}>Address:</Text>
            <Text style={styles.rightText}>
              70 Settrington Rd, LONDON, SW6, 3BA
            </Text>
          </View>

          <View style={styles.rowBox}>
            <Text style={styles.leftText}>Postal:</Text>
            <Text style={styles.rightText}>SW6 3BA</Text>
          </View>

          <View style={styles.rowBoxOrder}>
            <Text style={styles.Order}>Order Instruction:</Text>
          </View>

          <View style={styles.rowBox}>
            <Text style={styles.leftText}>PickUp:</Text>
            <Text style={styles.rightText}>10/26/2026</Text>
          </View>

          <View style={styles.rowBox}>
            <Text style={styles.leftText}>DropOff:</Text>
            <Text style={styles.rightText}>7:00 PM - 11 PM</Text>
          </View>

          <View style={styles.RewBox1}>
            <Text style={styles.leftText}>
              Special Collection Instruction :
            </Text>
            <TextInput
              style={styles.inputstyle}
              placeholder="e.g please knock door bell not working"
              value={instruction}
              onChangeText={setInstruction}
            />

            <Text style={[styles.leftText, { marginTop: 10 }]}>
              Special Delivery Instruction :
            </Text>
            <TextInput
              style={styles.inputstyle}
              placeholder="e.g Leave Laundry in the porch"
              value={instruction}
              onChangeText={setInstruction}
            />
          </View>
        </View>

        {/* Payment Gateway */}
        <View style={styles.PayView}>
          <Text style={styles.TitlePay}>Payment Gateway</Text>

          <TouchableOpacity
            style={styles.option}
            onPress={() => setSelected('cod')}
          >
            <View style={styles.circle}>
              {selected === 'cod' && <View style={styles.checkedCircle} />}
            </View>
            <Text style={styles.optionText}>Cash on Delivery</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.option}
            onPress={() => setSelected('online')}
          >
            <View style={styles.circle}>
              {selected === 'online' && <View style={styles.checkedCircle} />}
            </View>
            <Text style={styles.optionText}>
              Secure Online (Credit/Debit Card)
            </Text>
          </TouchableOpacity>
        </View>
      </View>


      <TouchableOpacity
        style={styles.placeBtn}
        onPress={() => navigation.navigate('OrderPlaced')}
      >
        <Text style={styles.placeBtnText}>Place Order</Text>
      </TouchableOpacity>
    </View>
  );
};

export default OrderDetialScreen;

const styles = StyleSheet.create({
  MainView: {
    flex: 1,
    backgroundColor: '#FFF',
    paddingHorizontal: 15,
    paddingTop: 13,
    justifyContent: 'space-between',
  },
  Header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  backbtnn: {
    height: width * 0.12,
    width: width * 0.12,
    borderRadius: (width * 0.12) / 2,
    borderWidth: 1,
    borderColor: '#4D4D4D',
    alignItems: 'center',
    justifyContent: 'center',
  },
  Textslct: {
    fontSize: 19,
    marginLeft: 15,
    fontFamily: 'Poppins-Regular',
  },
  Content: {
    flex: 1,
    justifyContent: 'flex-start',
  },
  invoiceDetails: {
    padding: 12,
    backgroundColor: '#E9E9E9',
    borderRadius: 15,
    marginBottom: 5,
  },
  rowBox: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 6,
  },
  leftText: {
    fontSize: 15,
    fontFamily: 'Poppins-Regular',
  },
  rightText: {
    fontSize: 15,
    flex: 1,
    textAlign: 'right',
    flexWrap: 'wrap',
    maxWidth: '60%',
    paddingRight: 10, // moved slightly inward
  },
  rowBoxOrder: {
    paddingVertical: 8,
  },
  Order: {
    fontSize: 16,
    fontFamily: 'Poppins-Regular',
  },
  RewBox1: {
    marginTop: 10,
  },
  inputstyle: {
    backgroundColor: 'white',
    height: 50,
    width: '100%',
    borderRadius: 8,
    paddingHorizontal: 10,
    marginTop: 7,
    fontSize: 14,
  },
  PayView: {
    padding: 12,
    borderRadius: 12,
    marginBottom: 15,
  },
  TitlePay: {
    fontSize: 16,
    marginBottom:4,
    fontFamily: 'Poppins-Regular',
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  circle: {
    height: 18,
    width: 18,
    borderRadius: 9,
    borderWidth: 2,
    borderColor: '#E65425',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  checkedCircle: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#E65425',
  },
  optionText: {
    fontSize: 14,
    fontWeight: '500',
  },
  placeBtn: {
    backgroundColor: '#E65425',
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 5,
    position: "absolute",
    bottom: 20,
    width: "100%",
    alignSelf:"center",
  },
  placeBtnText: {
    color: '#fff',
    fontSize: 16,
    fontFamily: 'Poppins-Regular',
  },
});
