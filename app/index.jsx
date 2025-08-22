import { View, Text,TouchableOpacity } from 'react-native'
import React from 'react'
import { Link } from 'expo-router';
import  'react-native-gesture-handler' 


const index = () => {
  return (
    <View style={{flex:1,justifyContent:'center',alignItems:'center',backgroundColor:'#9ee9bbff'}}>
      <Text numberOfLines={1} style={{ textAlign:'center' , fontSize:26,fontWeight:'700'}}>Welcome To Homescreen</Text>
 
  <View>
           <TouchableOpacity  style={{height:84,
     width:230,
     backgroundColor:'#449b06ff',
     borderRadius:22,
     
     marginTop:42}}>
           <Link style={{  fontSize:42,
     color:'#082e86ff',
   textAlign:'center',
 paddingEnd:'12',
  paddingTop:9,
   fontWeight:'bold'}} href={'/Register'}> Register
             </Link>   
        
           </TouchableOpacity>
          </View>

    </View>
  )
}

export default index; 