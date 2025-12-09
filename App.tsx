import { StatusBar, StyleSheet} from 'react-native';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Login from './Src/Screens/Login';
import Singup from './Src/Screens/Singup';
import Reset from './Src/Screens/Reset';
import Otp from './Src/Screens/Otp';
import TabNav from './Src/Screens/TabNavigator/TabNav';
import Profile from './Src/Screens/Profile';
import EditProfile from './Src/Screens/EditProfile';
import PrivacyPolicy from'./Src/Screens/PrivacyPolicy'
import DltAct from './Src/Screens/DltAct'
import Cart from './Src/Screens/ViewCart'
import CheckOut from './Src/Screens/CheckOut'
import OrderDetailScreen from './Src/Screens/OrderDetialScreen'
import OrderSucesfully from './Src/Screens/OrderSucesfullyDone'
import OrderSucesfullyDone from './Src/Screens/OrderSucesfullyDone';
import OrderPLaced from './Src/Screens/OrderPlaced'
import LogOut from './Src/Screens/LogOut'
import SplashScreen from './Src/Screens/SplashScreen'
const Stack = createNativeStackNavigator();
const App = () => {
  return (

     <NavigationContainer>
<StatusBar hidden/>
<Stack.Navigator screenOptions={{ headerShown: false }}>
  <Stack.Screen name='SplashScreen' component={SplashScreen}/>
<Stack.Screen name='Login' component={Login}/>
<Stack.Screen name='Singup' component ={Singup}/>
<Stack.Screen name='Reset' component ={Reset}/>
<Stack.Screen name='Otp' component ={Otp}/>
<Stack.Screen name='Profile' component={Profile}/>
<Stack.Screen name='TabNav' component={TabNav}/>
<Stack.Screen name='EditProfile' component={EditProfile}/>
<Stack.Screen name='PrivacyPolicy' component={PrivacyPolicy}/>
<Stack.Screen name='DltAct' component={DltAct}/>
<Stack.Screen name='Cart' component={Cart}/>
<Stack.Screen name='CheckOut' component={CheckOut}/>
<Stack.Screen name='OrderDetailScreen' component={OrderDetailScreen}/>
<Stack.Screen name='OrderSucesfullyDone' component={OrderSucesfullyDone}/>
<Stack.Screen name='OrderPlaced' component={OrderPLaced}/>
<Stack.Screen name='LogOut' component={LogOut}/>
</Stack.Navigator>

     </NavigationContainer>

  )
}

export default App

const styles = StyleSheet.create({})