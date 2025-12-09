import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Dimensions,
  ScrollView,
  Platform,
} from 'react-native';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import DateTimePicker from '@react-native-community/datetimepicker';

const { width, height } = Dimensions.get('window');

const Home = ({ navigation }) => {
  const [pickupDate, setPickupDate] = useState(new Date());
  const [pickupStartTime, setPickupStartTime] = useState(new Date());
  const [pickupEndTime, setPickupEndTime] = useState(
    new Date(new Date().getTime() + 2 * 60 * 60 * 1000)
  );

  const [dropoffDate, setDropoffDate] = useState(new Date());
  const [dropoffStartTime, setDropoffStartTime] = useState(new Date());
  const [dropoffEndTime, setDropoffEndTime] = useState(
    new Date(new Date().getTime() + 2 * 60 * 60 * 1000)
  );

  const [showPicker, setShowPicker] = useState(false);
  const [pickerMode, setPickerMode] = useState('date');
  const [targetField, setTargetField] = useState('');

  const showDateTimePicker = (mode, field) => {
    setPickerMode(mode);
    setTargetField(field);
    setShowPicker(true);
  };

  const onChange = (event, selectedDate) => {
    if (event.type === 'dismissed') {
      setShowPicker(false);
      return;
    }
    if (!selectedDate) return;

    switch (targetField) {
      case 'pickupDate':
        setPickupDate(selectedDate);
        break;
      case 'pickupStartTime':
        setPickupStartTime(selectedDate);
        setTimeout(() => {
          setPickerMode('time');
          setTargetField('pickupEndTime');
          setShowPicker(true);
        }, 500);
        break;
      case 'pickupEndTime':
        setPickupEndTime(selectedDate);
        break;
      case 'dropoffDate':
        setDropoffDate(selectedDate);
        break;
      case 'dropoffStartTime':
        setDropoffStartTime(selectedDate);
        setTimeout(() => {
          setPickerMode('time');
          setTargetField('dropoffEndTime');
          setShowPicker(true);
        }, 500);
        break;
      case 'dropoffEndTime':
        setDropoffEndTime(selectedDate);
        break;
    }

    setShowPicker(false);
  };

  // Format date & time
  const formatDate = (date) => {
    const yyyy = date.getFullYear();
    const mm = (date.getMonth() + 1).toString().padStart(2, '0');
    const dd = date.getDate().toString().padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
  };

  const formatTime = (date) => {
    let hours = date.getHours();
    const minutes = date.getMinutes().toString().padStart(2, '0');
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12 || 12;
    return `${hours}:${minutes} ${ampm}`;
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>

    
              <Text style={styles.Heading}>Welcome Back, Faizan</Text>





      <View style={styles.title}>
        <FontAwesome name="map-marker" color={'#E85127'} size={width * 0.07} />
         <Text style={styles.TitleText}>
          70 Setrington Road, LONDON, SW6 3BA, UNITED KINGDOM
        </Text>

       
      </View>



      <View style={{marginTop: 10,}}>
            <Text style={styles.picupStyle}>Pickup Details</Text>

      </View>

      <TouchableOpacity
        style={styles.mainViewOpacity}
        onPress={() => showDateTimePicker('date', 'pickupDate')}
      >
        <Text style={styles.headingBtn}>{formatDate(pickupDate)}</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.mainViewOpacity, styles.rowBetween]}
        onPress={() => showDateTimePicker('time', 'pickupStartTime')}
      >
        <Text style={styles.headingBtn}>
          {formatTime(pickupStartTime)} - {formatTime(pickupEndTime)}
        </Text>
        <FontAwesome name="clock-o" color={'#E85127'} size={width * 0.06} />
      </TouchableOpacity>

      {/* Dropoff Details */}
      <Text style={styles.picupStyle}>Dropoff Details</Text>

      <TouchableOpacity
        style={styles.mainViewOpacity}
        onPress={() => showDateTimePicker('date', 'dropoffDate')}
      >
        <Text style={styles.headingBtn}>{formatDate(dropoffDate)}</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.mainViewOpacity, styles.rowBetween]}
        onPress={() => showDateTimePicker('time', 'dropoffStartTime')}
      >
        <Text style={styles.headingBtn}>
          {formatTime(dropoffStartTime)} - {formatTime(dropoffEndTime)}
        </Text>
        <FontAwesome name="clock-o" color={'#E85127'} size={width * 0.06} />
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.btn}
        onPress={() => navigation.navigate('Cart')}
      >
        <Text style={styles.ContiText}>Continue</Text>
      </TouchableOpacity>

      {showPicker && (
        <DateTimePicker
          value={new Date()}
          mode={pickerMode}
          display={Platform.OS === 'ios' ? 'spinner' : 'default'}
          onChange={onChange}
        />
      )}
    </ScrollView>
  );
};

export default Home;

const styles = StyleSheet.create({
  container: { flexGrow: 1, paddingHorizontal: width * 0.05, backgroundColor: '#fff', paddingTop: width * 0.05, },
  Heading: {
    fontSize:  20,
        fontFamily: 'Montserrat-Bold',

  },
  title: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',


  },
  TitleText: {
    fontSize: width * 0.036,
    color: '#303031',
    marginLeft: width * 0.030,
    flexShrink: 1,
    fontFamily: 'Poppins-Regular',
  },
  picupStyle: {
    fontSize: width * 0.05,
    fontWeight: '500',
    color: 'Black',
    fontFamily: 'Poppins-Regular',
  },
  mainViewOpacity: {
    backgroundColor: '#E9E9E9',
    height: height * 0.09,
    width: '100%',
    borderRadius: 18,
    paddingHorizontal: width * 0.04,
    marginBottom: height * 0.015,
    justifyContent: 'center',
  },
  rowBetween: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headingBtn: {
    fontSize: width * 0.045,
    fontFamily: 'Poppins-Regular',
  },
  btn: {
    width: '100%',
    backgroundColor: '#E65425',
    paddingVertical: height * 0.020,
    alignItems: 'center',
    borderRadius: 10,
    marginTop: height * 0.02,
    marginBottom: height * 0.02,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  ContiText: {
    color: '#FFF1EA',
    fontWeight: '500',
    fontSize: width * 0.045,
    fontFamily: 'Poppins-Regular',
  },
});
