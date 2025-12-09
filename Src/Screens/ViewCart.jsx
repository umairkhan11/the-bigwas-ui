import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ScrollView,
  FlatList,
  Dimensions,
} from 'react-native';
import React, { useState } from 'react';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Feather from 'react-native-vector-icons/Feather';

const { width, height } = Dimensions.get('window');

const Cart = ({ navigation }) => {
  const tabs = [
    { id: 1, name: 'Special Offers' },
    { id: 2, name: 'Shirt Service' },
    { id: 3, name: 'Dry Cleaning' },
    { id: 4, name: 'House Hold' },
  ];

  const [activetab, setActibeTab] = useState(1);

  // Dummy items for each tab with consistent styling
  const tabItems = {
    1: [
      {
        id: 1,
        name: '5 x Men Shirts',
        description: 'Washed, Iron & on Hanger',
        price: 10,
      },

      { id: 2, name: '5 x Men Shirts', description: 'Washed, Iron & on Hanger', price: 10 },
    ],
    2: [
      { id: 1, name: '5 x Men Shirts', description: 'Washed, Iron & on Hanger', price: 12 },
      {
        id: 2,
        name: 'Shirt Service ',
        description: 'Special treatment',
        price: 15,
      },
    ],
    3: [
      {
        id: 1,
        name: 'Dry Cleaning ',
        description: 'Delicate fabric',
        price: 15,
      },
      { id: 2, name: 'Dry Cleaning ', description: 'Special care', price: 18 },
    ],
    4: [
      {
        id: 1,
        name: 'House Hold Item ',
        description: 'Clean & Pack',
        price: 25,
      },
      {
        id: 2,
        name: 'House Hold Item ',
        description: 'Ironing included',
        price: 30,
      },
    ],
  };

  return (
    <View style={styles.MainView}>
      <ScrollView contentContainerStyle={{ paddingBottom: 120 }}>
        {/* Header */}
        <View style={styles.Header}>
          <TouchableOpacity
            style={styles.backbtnn}
            onPress={() => navigation.goBack()}
          >
            <Ionicons name="arrow-back" size={24} color="#000" />
          </TouchableOpacity>

          <Text style={styles.Textslct}>Select Items</Text>

          <View
            style={[
              styles.backbtnn,
              { backgroundColor: '#049EBB', borderColor: 'white' },
            ]}
          >
            <Feather name="shopping-cart" size={24} color="white" />
          </View>
        </View>

        {/* Tabs with FlatList */}
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={tabs}
          keyExtractor={item => item.id.toString()}
          contentContainerStyle={styles.AllButtonView}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[
                styles.AllowEach,
                {
                  borderBottomColor:
                    activetab === item.id ? '#E65425' : 'transparent',
                },
              ]}
              onPress={() => setActibeTab(item.id)}
            >
              <Text
                style={[
                  styles.Textspecial,
                  { color: activetab === item.id ? '#1F1F1F' : '#1F1F1F' },

                ]}
                numberOfLines={1}
              >
                {item.name}
              </Text>
            </TouchableOpacity>
          )}
        />

        {/* Items for active tab */}
        {tabItems[activetab]?.map(item => (
          <View key={item.id} style={styles.AllTxt}>
            <View>
              <Text style={styles.Mensstyle}>{item.name}</Text>
              <Text style={styles.washedstyle}>{item.description}</Text>
              <Text style={styles.price}>Price: £{item.price.toFixed(2)}</Text>
            </View>

            <View style={styles.btnall}>
              <TouchableOpacity style={styles.InputBtn}>
                <Text style={styles.TextStyleBtn}> - </Text>
              </TouchableOpacity>

              <View style={styles.quantityzero}>
                <Text>0</Text>
              </View>

              <TouchableOpacity style={styles.InputBtn}>
                <Text style={styles.TextStyleBtn}> + </Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </ScrollView>

      {/* View Cart Button */}
      <TouchableOpacity
        style={styles.CartView}
        onPress={() => navigation.navigate('CheckOut')}
      >
        <Text style={styles.cartText}>View Cart</Text>
      </TouchableOpacity>
    </View>
  );
};

export default Cart;

const styles = StyleSheet.create({
  MainView: { flex: 1, backgroundColor: '#FFF' },
  Header: {
    height: height * 0.1,
    width: '90%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    alignSelf: 'center',
    marginTop: 10,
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
    fontSize: width * 0.055,
    width: '55%',
    color: '#0C0C0C',
    textAlign: 'center',
        fontFamily: 'Montserrat-Medium',

  },
  AllButtonView: {
    flexDirection: 'row',
    marginVertical: 10,
  },
  AllowEach: {
    width: width / 3.3,
    borderBottomWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    height: height * 0.06,
    marginHorizontal: 5,

  },
  Textspecial: {
    fontSize: 13,
    textAlign: 'center',
color: "#757575",
    fontFamily: 'Montserrat-Medium',
  },
  AllTxt: {
    width: '95%',
    flexDirection: 'row',
    backgroundColor: '#E9E9E9',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
    borderRadius: 15,
    alignSelf: 'center',
    marginBottom: 12,
  },
  Mensstyle: {
    fontSize: width * 0.048,
    fontWeight: 'bold',


  },
  washedstyle: {
    color: 'black',
    fontSize: width * 0.038,
    // fontFamily: "Poppins-Regular"
  },
  price: {
    fontSize: width * 0.04,

    fontWeight: 'bold',
  },
  btnall: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  InputBtn: {
    backgroundColor: '#009FBA',
    height: width * 0.09,
    width: width * 0.09,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quantityzero: {
    backgroundColor: 'white',
    height: width * 0.09,
    width: width * 0.09,
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 5,
  },
  TextStyleBtn: { color: 'white', fontSize: width * 0.045, fontWeight: 'bold' },
  CartView: {
    position: 'absolute',
    bottom: 8,
    alignSelf: 'center',
    width: '90%',
    backgroundColor: '#E65425',
    paddingVertical: 16,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 12,
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowOffset: { width: 0, height: 3 },
    elevation: 5,
  },
  cartText: {
    fontSize: width * 0.045,
    color: 'white',

    fontWeight: 'bold',
  },
});
