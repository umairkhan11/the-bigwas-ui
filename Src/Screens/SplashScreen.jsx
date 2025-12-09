import React, { useEffect, useRef } from 'react';
import { StyleSheet, View, Image, Animated } from 'react-native';

const SplashScreen = ({ navigation }) => {
  const fadeAnim = useRef(new Animated.Value(0)).current; // initial opacity 0

  useEffect(() => {
    // Step 1: Fade-in
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1500, // 1.5 seconds fade-in
      useNativeDriver: true,
    }).start(() => {
      // Step 2: Wait 1.5 seconds then fade-out
      setTimeout(() => {
        Animated.timing(fadeAnim, {
          toValue: 0,
          duration: 1000, // 1 second fade-out
          useNativeDriver: true,
        }).start(() => {
          navigation.navigate('Login'); // navigate after fade-out
        });
      }, 1500); // wait before fade-out
    });
  }, []);

  return (
    <View style={styles.container}>
      <Animated.Image
        source={require('../Images/Splash.jpg')}
        style={[styles.image, { opacity: fadeAnim }]}
      />
    </View>
  );
};

export default SplashScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
});
