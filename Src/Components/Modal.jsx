import { StyleSheet, Text, TouchableOpacity, View, Modal } from 'react-native';
import React, { useState } from 'react';

const Modal = () => {
  const [visible, setVisible] = useState(false);
  return (
    <View style={styles.containner}>
      <TouchableOpacity style={styles.openbtn} onPress={() => setVisible(true)}>
        <Text>show Modal</Text>
      </TouchableOpacity>

      <Modal>
        <View style={styles.modalOverlay}>
          <View style={styles.ModalView}>
            <Text style={styles.Title}> ARE YOU SURE ?</Text>
            <Text  style={styles.Text}> You wannt? ?</Text>

            <TouchableOpacity onPress={() => setVisible(false)}
            style={styles.closebtn}
            
            >
              <Text style={styles.lozobtntxt}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default Modal;

const styles = StyleSheet.create({

    containner: {

        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
    openbtn : {
        backgroundColor: "grey",
        paddingVertical: 12,
        paddingHorizontal: 24,
        borderRadius: 12,
        elevation: 3,
    },
    btntxt: {
        backgroundColor: "whhite",
        fontSize: 24,
        fontWeight: "bold",
    },

    modalOverlay: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "rgba(0,0,0,0.7)"
    },
    ModalView: {
        width: "80%",
        backgroundColor: "white",
        borderRadius: 20,
        alignItems: "center",
        elevation: 5,
    },
    Title: {
        fontSize: 22,
        fontWeight: "bold",
        marginBottom: 10,
        color: "green",
    },
    Text: {
        fontSize: 15,
        marginBottomb: 10,
        textAlign: "center",
        color: "black"
    },

    closebtn: {
        backgroundColor: "#03dace",
        paddingVertical: 10,
        paddingHorizontal: 20,
        borderRadius: 20,
        elevation: 3,
    },
    lozobtntxt: {
        color: "white",
        fontSize: 16,
        fontWeight: "bold",
    }
});
