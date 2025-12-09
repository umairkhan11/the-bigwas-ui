import React, { useState } from 'react';
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

export default function LogoutPopup() {
  const [visible, setVisible] = useState(false);

  const open = () => setVisible(true);
  const close = () => setVisible(false);

  const handleYes = () => {
    // 👇 yahan apni logout logic lagao (e.g., clearing async storage, navigating to login screen)
    console.log('User Logged Out');
    setVisible(false);
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={open} style={styles.logoutButton}>
        <Icon name="logout" size={24} color="#fff" />
        <Text style={styles.logoutButtonText}>Log Out</Text>
      </TouchableOpacity>

      <Modal
        visible={visible}
        transparent
        animationType="fade"
        onRequestClose={close}
      >
        <View style={styles.overlay}>
          <View style={styles.modalCard}>
            <Icon
              name="logout-variant"
              size={48}
              color="#222"
              style={{ marginBottom: 10 }}
            />
            <Text style={styles.title}>Are you sure you want to log out?</Text>

            <View style={styles.buttons}>
              <TouchableOpacity style={[styles.btn, styles.no]} onPress={close}>
                <Text style={styles.noText}>No</Text>
              </TouchableOpacity>

              <TouchableOpacity style={[styles.btn, styles.yes]} onPress={handleYes}>
                <Text style={styles.yesText}>Yes</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9f9f9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoutButton: {
    flexDirection: 'row',
    backgroundColor: '#f57c00', // orange for logout
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 10,
    alignItems: 'center',
  },
  logoutButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalCard: {
    width: '80%',
    backgroundColor: '#fff',
    borderRadius: 12,
    // padding: 25,
    alignItems: 'center',
    elevation: 6,
  },
  title: {
    fontSize: 16,
    textAlign: 'center',
    color: '#333',
    marginBottom: 20,
    fontWeight: '500',
  },
  buttons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    position: 'absolute',
    bottom: 0,
  },
  btn: {
    flex: 1,
    marginHorizontal: 5,
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  no: {
    backgroundColor: '#eee',
  },
  yes: {
    backgroundColor: '#f57c00',
  },
  noText: {
    color: '#333',
    fontWeight: '600',
  },
  yesText: {
    color: '#fff',
    fontWeight: '600',
  },
});
