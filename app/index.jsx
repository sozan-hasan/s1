// import { StyleSheet, Text, View,Image,Button,Alert } from 'react-native'
// import img from '../assets/rainbow.jpg'
// import { Link } from 'expo-router'
// import { useNavigation } from '@react-navigation/native'

// const Home = () => {
//   const navigation = useNavigation();

//   return (
//     <View style={styles.container}>
      

      {/* <Text style={styles.title}>
        Business Card</Text> */}
      // <Image source={img} style={styles.img}/>
      // <Button title='Contact' 
      // onPress={() => navigation.navigate('about')}
      // color="#e88733ff"/>
      // <Image source={img} style={styles.img}/>

      {/* <Text style={{fontSize:22,marginBottom:10}}>Name : Sozan</Text>
      <Text style={{fontSize:22,marginBottom:10}}>Title : Tartous</Text>
      <Text style={{fontSize:22,marginBottom:100}}>Number : 0098636374</Text>
      <Button title='Contact' color="#e88733ff" onPress={() => Alert.alert('Simple Button pressed')}/> */}
      {/* <Link href="/about" style={styles.Link}>About Page</Link> */}
    
//     </View>

//   )
// }

// export default Home

// const styles = StyleSheet.create({
//   container:{
//     flex:1,
//     flexDirection:'row',
//     alignItems:'center',
//     justifyContent: 'space-between',
//     marginHorizontal: 2,
//     gap:10,
//     backgroundColor:'pink',

//   },
//   title:{
//     fontWeight:'bold',
//     fontSize:50,
//   },

//   img:{
//     flex:1,
//     marginVertical:60,
//     height:150,
//     width:150,
//     borderRadius:100,
//   },
//   Link:{
//     marginVertical:10,
//     borderBottomWidth:1,
//   },
  // bt:{
  //   backgroundColor: '#2b00ffff',
  //   padding: 10,
  //   borderRadius: 5,
  //   alignItems: 'center',
  //   marginVertical: 10,
  // },
// })


// import { StyleSheet,View } from "react-native";
// import SplashScreen from "./splashscreenview";
// import Fpage from "./app/fpage";
// import { useEffect, useState } from "react";


// export default function App(){
//     const [isShowSplashScreen, setIsShowSplashScreen]=useState(true);
    
//     useEffect(() =>{
//         setTimeout(() =>{
//             setIsShowSplashScreen(false);
//         },3000);

//     });
    
//     return(
//     <View style={styles.container}>
//     {isShowSplashScreen ? <SplashScreen/> : <Fpage/> }
//     </View>)
// }
// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//   },
// });


// import React,{useEffect,useState} from 'react';
// import{View,Text,StyleSheet,Image,Button} from 'react-native'
// import img1 from '../assets/b1.jpg'
// import img2 from '../assets/r.png'

import React,{useEffect,useState} from 'react';
import{View,Text,StyleSheet,Image,Button} from 'react-native'
import img1 from '../assets/b1.jpg'
import img2 from '../assets/r.png'
import img3 from '../assets/1.jpg'
import { useNavigation } from 'expo-router';


const SplashScreen=()=>(
  <View>
    <Image source={img3}/>
  </View>
);

const Indexs=()=>{
  const navigation=useNavigation()
  return(
  <View style={styles.con}>
    <Text style={{fontSize:40,marginTop:60}}>Classico</Text>
    <View style={styles.container}>
      <Image source={img1} style={styles.img}/>
      <Text>5-0</Text>
      <Image source={img2} style={styles.img}/>
    </View>
    <View>
      <Text>
        Date: Septemper 06,2023
        Final Score:Barca Win
      </Text>
    </View>
    <View style={styles.container}>
      <Button title='Barca Details' onPress={()=>navigation.navigate('about')}/>
      <Button title='RealM Details' onPress={()=>navigation.navigate('aboutr')}/>
    </View>
  </View>
)};

const App= ()=>{
  const[showSplash,setShowSplash]= useState(true);

  useEffect(()=>{
    const timer = setTimeout(()=>{
      setShowSplash(false);
    },2000)
    
    return ()=> clearTimeout(timer);
  },[]);
  return showSplash ? <SplashScreen/> : <Indexs/>;
};

const styles = StyleSheet.create({
    img:{
    flex:1,
    marginVertical:60,
    height:150,
    width:150,
    borderRadius:100,
   },
     container:{
     flex:1,
     flexDirection:'row',
     alignItems:'center',
     justifyContent: 'space-between',
    //  marginHorizontal: 2,
     gap:10,
   },
   con:{
    flex:1,
     flexDirection:'column',
     alignItems:'center',
     justifyContent: 'space-between',
    //  marginHorizontal: 2,
     gap:30,
   }
})
export default App;