import React, { useState } from 'react';
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  StyleSheet,
  Pressable,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

export default function DeleteAccountPopup() {
  const [visible, setVisible] = useState(false);

  const open = () => setVisible(true);
  const close = () => setVisible(false);

  const handleYes = () => {
    // 👇 yahan apni delete account logic lagao (API call etc.)
    console.log('Account Deleted');
    setVisible(false);
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={open} style={styles.deleteButton}>
        <Icon name="delete" size={24} color="#fff" />
        <Text style={styles.deleteButtonText}>Delete Account</Text>
      </TouchableOpacity>

      <Modal
        visible={visible}
        transparent
        animationType="fade"
        onRequestClose={close}
      >
        <View style={styles.overlay}>
          <View style={styles.modalCard}>
            <Icon name="trash-can-outline" size={48} color="#222" style={{ marginBottom: 10 }} />
            <Text style={styles.title}>Are you sure you want to delete your account?</Text>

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
  deleteButton: {
    flexDirection: 'row',
    backgroundColor: '#e53935',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 10,
    alignItems: 'center',
  },
  deleteButtonText: {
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
    paddingHorizontal: 20,
    paddingBottom: 0,
    alignItems: 'center',
    elevation: 6,
  },
  title: {
    fontSize: 18,
    color: '#222',
    fontWeight: '700',
    marginBottom: 10,
  },
  buttons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    bottom: 0,
    position: "absolute",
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
    backgroundColor: '#e53935',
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
