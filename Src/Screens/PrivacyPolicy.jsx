import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  Platform,
  ToastAndroid,
  Alert,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import LinearGradient from 'react-native-linear-gradient';

const { width, height } = Dimensions.get('window');

const PrivacyPolicyScreen = ({ navigation }) => {
  const sections = [
    {
      title: 'Introduction',
      icon: <Ionicons name="information-outline" size={22} color="#FF6D00" />,
      text: 'Your privacy is important to us. This Privacy Policy explains how we collect, use, and protect your personal information.'
    },
    {
      title: 'Information We Collect',
      icon: <MaterialCommunityIcons name="account-outline" size={22} color="#FF6D00" />,
      text: 'We may collect information such as your name, email, and usage data to provide and improve our services. We do not share this information without consent.'
    },
    {
      title: 'How We Use Information',
      icon: <MaterialCommunityIcons name="settings-outline" size={22} color="#FF6D00" />,
      text: 'We use the information to personalize your experience, provide support, and send updates. Analytics help us improve our services.'
    },
    {
      title: 'Security',
      icon: <MaterialCommunityIcons name="shield-outline" size={22} color="#FF6D00" />,
      text: 'We implement strong security measures to protect your information from unauthorized access.'
    },
    {
      title: 'Your Rights',
      icon: <MaterialCommunityIcons name="account-check-outline" size={22} color="#FF6D00" />,
      text: 'You can access, modify, or delete your personal data. Contact us anytime to exercise these rights.'
    },
    {
      title: 'Changes to Privacy Policy',
      icon: <MaterialCommunityIcons name="update" size={22} color="#FF6D00" />,
      text: 'We may update our Privacy Policy periodically. All changes will be posted on this page with the revision date.'
    },
    {
      title: 'Contact Us',
      icon: <MaterialCommunityIcons name="email-outline" size={22} color="#FF6D00" />,
      text: 'If you have questions, contact us at privacy@example.com.'
    }
  ];

  const handleAgree = () => {
    // Perform your action (API call / save preference)
    console.log('Agreed successfully');

    // Show toast / alert
    if (Platform.OS === 'android') {
      ToastAndroid.show('Agreed successfully!', ToastAndroid.SHORT);
    } else {
      Alert.alert('Success', 'Agreed successfully!');
    }

    // Navigate back after short delay so user can see toast
    setTimeout(() => {
      navigation.goBack();
    }, 800);
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <LinearGradient
        colors={['#FF7F50', '#FF4500']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.header}
      >
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Privacy Policy</Text>
      </LinearGradient>

      {/* Content */}
      <ScrollView contentContainerStyle={styles.contentContainer} showsVerticalScrollIndicator={false}>
        {sections.map((section, index) => (
          <View key={index} style={styles.card}>
            <View style={styles.cardHeader}>
              <View style={styles.iconCircle}>{section.icon}</View>
              <Text style={styles.sectionTitle}>{section.title}</Text>
            </View>
            <Text style={styles.paragraph}>{section.text}</Text>
          </View>
        ))}
      </ScrollView>

      {/* Bottom Button */}
      <View style={styles.buttonWrapper}>
        <TouchableOpacity style={styles.agreeButton} onPress={handleAgree}>
          <Text style={styles.agreeText}>Agree & Continue</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default PrivacyPolicyScreen;

// --- Styles remain same as your previous code ---
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9f9f9',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: height * 0.05,
    paddingHorizontal: width * 0.05,
    paddingBottom: height * 0.025,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 3,
  },
  backButton: { padding: 8 },
  headerTitle: { fontSize: 22, fontWeight: '700', marginLeft: 15, color: '#fff' },
  contentContainer: { paddingHorizontal: width * 0.05, paddingBottom: height * 0.18, paddingTop: 15 },
  card: { backgroundColor: '#fff', borderRadius: 16, padding: 20, marginBottom: 12, shadowColor: '#000', shadowOpacity: 0.05, shadowOffset: { width: 0, height: 3 }, shadowRadius: 6, elevation: 4 },
  cardHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  iconCircle: { height: 36, width: 36, borderRadius: 18, backgroundColor: '#FFF3E0', alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  sectionTitle: { fontSize: 17, fontWeight: '700', color: '#222' },
  paragraph: { fontSize: 14, color: '#555', lineHeight: 22, fontWeight: '400' },
  buttonWrapper: { position: 'absolute', bottom: 15, width: '100%', alignItems: 'center' },
  agreeButton: { width: width * 0.9, backgroundColor: '#FF4500', paddingVertical: 16, borderRadius: 14, alignItems: 'center', justifyContent: 'center', elevation: 4 },
  agreeText: { fontSize: 16, fontWeight: '700', color: '#fff' },
});
