import { StyleSheet, Text, View,useColorScheme,Image,Button,Pressable } from 'react-native'
import img from '../assets/rainbow.jpg'
import React from 'react'
import { Link } from 'expo-router'
import { Colors } from '../constants/colors'
import { useNavigation } from '@react-navigation/native'

const About = ({onPress}) => {
  const navigation = useNavigation();
  const colorScheme = useColorScheme()
  const theme = Colors[colorScheme] ?? Colors.light
  return (
    <View style={[styles.container, {backgroundColor:theme.background}]}>
      {/* <Text style={styles.title}>About</Text>

      <Link href="/" style={styles.Link}>Back Home</Link> */}
      <Image source={img} style={styles.img}/>
      <Text style={{fontSize:22,marginBottom:10,color:theme.text}}>Name : rainBow</Text>
      <Image source={img} style={styles.img}/>
      <Text style={{fontSize:22,marginBottom:10,color:theme.text}}>Season: winter</Text>
      <Pressable 
      onPress={() => navigation.navigate('index')}
      style={({pressed}) => [
        pressed ? styles.btnPressed : styles.btnDefault,
      
      ]} >
        <Text style={styles.btnText}>Home</Text>
      </Pressable>

    </View> 
  )
}

export default About

const styles = StyleSheet.create({
    container:{
    flex:1,
    alignItems:'center',
    justifyContent:'center',
    gap:10,
  },
  title:{
    fontWeight:'bold',
    fontSize:25,
  },
  Link:{
    marginVertical:10,
    borderBottomWidth:1,
  },
   img:{
    height:150,
    width:150,
    borderRadius:100,
  },
  btn:{
    paddingVertical:12,
    paddingHorizontal:20,
    borderRadius:'50%',
    alignItems:'center',
    justifyContent:'center',
  },
  btnDefault:{
    backgroundColor:'#f49ef6ff'
  },
  btnPressed:{
    backgroundColor:'#901862ff'
  },
  btnText:{
    color:'white',
    fontSize:20,
    fontWeight:'bold',
  },
})