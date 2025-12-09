import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  Dimensions,
  Alert,
} from 'react-native';
import React, { useState } from 'react';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';

const { width, height } = Dimensions.get('window');

const EditProfile = () => {
  const navigation = useNavigation();

  const handlesave = () => {
    Alert.alert('Save Changes Has been Successfully');
  };

  const [Firstname, SetFirstName] = useState('');
  const [Lastname, SetLastName] = useState('');
  const [Email, SetEmail] = useState('');
  const [contact, SetConatct] = useState('');
  const [address, setAddress] = useState('');

  return (
    <View style={styles.MainView}>
      <View style={styles.editText}>
        <TouchableOpacity
          style={styles.backArrow}
          onPress={() => handlesave('Home')}
        >
          <Ionicons name="arrow-back" size={25} color="#000"   onPress={() => navigation.goBack()}
/>
        </TouchableOpacity>

        <Text style={styles.txtstyle}>Edit Profile</Text>

        <Image
          source={require('../Images/reviewsphoto.jpg')}
          style={styles.imgstyle}
        />
      </View>

      <ScrollView contentContainerStyle={styles.scrollconatiner}>
        <Text style={styles.Label}>First Name:</Text>
        <TextInput
          placeholder="Faizan"
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
          value={Firstname}
          onChangeText={SetFirstName}
          style={styles.InputStyle}
        />

        <Text style={styles.Label}>Last Name:</Text>
        <TextInput
          placeholder="Ahmed khan"
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
          value={Lastname}
          onChangeText={SetLastName}
          style={styles.InputStyle}
        />

        <Text style={styles.Label}>Email:</Text>
        <TextInput
          placeholder="Faizan@websoft.com"
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
          value={Email}
          onChangeText={SetEmail}
          style={styles.InputStyle}
        />

        <Text style={styles.Label}>Contact:</Text>
        <TextInput
          placeholder="0741155129"
          keyboardType="phone-pad"
          autoCapitalize="none"
          autoCorrect={false}
          value={contact}
          onChangeText={SetConatct}
          style={styles.InputStyle}
        />

        <Text style={styles.Label}>Address:</Text>
        <TextInput
          placeholder="70, Settington Road, LONDON, SWB, 3Ba,"
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
          multiline={true}
          value={address}
          numberOfLines={4}
          onChangeText={setAddress}
          style={styles.InputStyle}
        />
      </ScrollView>

      <TouchableOpacity style={styles.SaveBtn} onPress={handlesave}>
        <Text style={styles.btnTxt}>Save Changes</Text>
      </TouchableOpacity>
    </View>
  );
};

export default EditProfile;

const styles = StyleSheet.create({
  MainView: {
    flex: 1,
    backgroundColor: '#fff',
  },
  editText: {
    maxHeight: 200,
    alignItems: 'center',
    backgroundColor: '#E9E9E9',
    paddingVertical: 40,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    gap: 10,
    position: 'relative',
  },
  backArrow: {
    position: 'absolute',
    left: 15,
    top: 13,
  },
  imgstyle: {
    height: 90,
    width: 90,
    borderRadius: 2,
    marginTop: 20,
  },
  txtstyle: {
    left: 0,
    right: 0,
    textAlign: 'center',
    position: 'absolute',
    fontSize: 20,
    color: '#040404',
    fontFamily: 'Montserrat-Medium',
    top: 12,
  },
  Label: {
    fontSize: 17,
    color: '#040404',
    fontFamily: 'Montserrat-Medium',
  },
  scrollconatiner: {
    flexGrow: 1,
    padding: 15,
    gap: 10,
  },
  InputStyle: {
    fontSize: 19,
    backgroundColor: '#E9E9E9',
    height: 60,
    borderRadius: 10,
    paddingLeft: 10,
    paddingBottom: 6,
    color: "#333"
  },
  SaveBtn: {
    width: '96%',
    backgroundColor: '#E65425',
    paddingVertical: height * 0.023,
    alignItems: 'center',
    borderRadius: 10,
    marginBottom: height * 0.02,
    alignSelf: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  btnTxt: {
    color: 'white',
    fontSize: 17,
  },
});
