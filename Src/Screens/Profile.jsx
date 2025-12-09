import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Image,
  Text,
  TouchableOpacity,
  Modal,
  StatusBar,
} from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Feather from 'react-native-vector-icons/Feather';
import AntDesign from 'react-native-vector-icons/AntDesign';

const Profile = ({ navigation }) => {
  const [modalVisible, setModalVisible] = useState(false);

  const handleDeleteAccount = () => {
    console.log('Account deleted');
    setModalVisible(false);
  };

  return (
    <View style={styles.TopContainer}>

      <View style={styles.Top}>
        <Image
          source={require('../Images/reviewsphoto.jpg')}
          style={styles.imgstyle}
        />
        <Text style={styles.name}>Faizan Ahmed Khan</Text>
        <Text style={styles.address}>
          70 Settrington Road London, SW6 3BA, United Kingdom
        </Text>
        <View style={{ flexDirection: 'row', marginTop: 6, gap: 2 }}>
          <MaterialIcons name="call" size={17} color="#DA5B30" />
          <Text style={styles.contactno}>707411551429</Text>
        </View>
      </View>


      <View style={styles.icenitstyle}>
        <Feather name="edit" size={23} color="#DA5B30" />
        <TouchableOpacity
          style={styles.opacitystyle}
          onPress={() => navigation.navigate('EditProfile')}
        >
          <Text style={styles.edit}>Edit Profile</Text>
        </TouchableOpacity>
        <MaterialIcons name="keyboard-arrow-right" size={23} color="#DA5B30" />
      </View>

      {/* Privacy Policy */}
      <View style={styles.icenitstyle}>
        <Feather name="shield" size={23} color="#DA5B30" />
        <TouchableOpacity
          style={styles.opacitystyle}
          onPress={() => navigation.navigate('PrivacyPolicy')}
        >
          <Text style={styles.edit}>Privacy Policy</Text>
        </TouchableOpacity>
        <MaterialIcons name="keyboard-arrow-right" size={23} color="#DA5B30" />
      </View>

      {/* Delete Account */}
      <View style={styles.icenitstyle}>
        <AntDesign name="delete" size={23} color="#DA5B30" />
        <TouchableOpacity
          style={styles.opacitystyle}
          onPress={() => setModalVisible(true)}
        >
          <Text style={styles.edit}>Delete Account</Text>
        </TouchableOpacity>
        <MaterialIcons name="keyboard-arrow-right" size={23} color="#DA5B30" />
      </View>

      {/* Logout */}
      <View style={styles.icenitstyle}>
        <MaterialIcons name="logout" size={23} color="#DA5B30" />
        <TouchableOpacity style={styles.opacitystyle}>
          <Text style={styles.edit}>Logout</Text>
        </TouchableOpacity>
        <MaterialIcons name="keyboard-arrow-right" size={23} color="#DA5B30" />
      </View>

      <Modal
        visible={modalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setModalVisible(false)}
      
      >
        <View style={styles.overlay}>
          <View style={styles.modalCard}>
             <Text style={styles.dltstyle}>
                Delete Account
            </Text>
            <Text style={styles.modalTitle}>
              Are you sure you want to delete your account?
            </Text>


            <View style={styles.modalButtons}>

             <TouchableOpacity
                style={[styles.modalBtn, styles.deleteBtn]}
                onPress={handleDeleteAccount}
              >
                <Text style={styles.deleteText}>Yes</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.modalBtn, styles.cancelBtn]}
                onPress={() => setModalVisible(false)}
              >
                <Text style={styles.cancelText}>No</Text>
              </TouchableOpacity>

             
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default Profile;

const styles = StyleSheet.create({
  TopContainer: {
    flex: 1,
    backgroundColor: '#fff',
// paddingBottom: 10,
},
  Top: {
    alignItems: 'center',
    backgroundColor: '#E9E9E9',
    paddingVertical: 20,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  imgstyle: {
    height: 90,
    width: 90,
    borderRadius: 8,
  },
  name: {
    fontSize: 22,
    color: '#474747',
    fontWeight: '500',
  },
  address: {
    fontSize: 13,
    color: '#505050',
    marginTop: 3,
    fontWeight: '450',
  },
  icenitstyle: {
    marginVertical: 15,
    marginHorizontal: 18,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 0.5,
    borderBottomColor: '#E5E5E5',
    paddingBottom: 10,
  },
  opacitystyle: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  edit: {
    textAlign: 'center',
    fontSize: 17,
    color: '#282828',
    marginLeft: 8,
    fontWeight: 'bold',
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalCard: {
    height: 180,
    width: '85%',
    backgroundColor: '#fff',
    borderRadius: 12,
    alignItems: 'center',
    elevation: 8,
    overflow: "hidden",
    // justifyContent: "center",

  },
  modalTitle: {
    fontSize: 16,
    textAlign: 'center',
    color: '#333',
marginTop: 20,
maxWidth: "90%",
color: "grey",

fontWeight: '500',
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    bottom: 0,
    position: "absolute"
  },
  modalBtn: {
    height: 40,
    justifyContent: 'center',
    width: '50%',
    alignItems: 'center',
  },
  cancelBtn: {
    backgroundColor: '#eee',
  },
  deleteBtn: {
    backgroundColor: '#DA5B30',
  },
  cancelText: {
    color: '#333',
    fontWeight: '600',
  },
  deleteText: {
    color: '#fff',
    fontWeight: '600',
  },
  contactno: {
    color: '#474747',
    fontSize: 13,
  },

  dltstyle: {

    fontSize: 18,
    fontWeight: "500",
    marginTop: 10,
  }
});
