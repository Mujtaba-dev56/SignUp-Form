import { View, Text ,Image, TextInput, TouchableOpacity, Pressable} from 'react-native'
import React from 'react';
import { Link, useRouter } from 'expo-router';

// import { useAnimatedReaction } from 'react-native-reanimated';


const Login = () => {
// const router= useRouter();
  return (

    
       
           <View
           style={{flex:1,backgroundColor:'#61d248ff',justifyContent:'center',alignItems:'center'}}>
        
         <View style={{flex:0.5 ,justifyContent:'center',}} >
<Text style={{color:'black',fontWeight:'bold',fontSize:44}}>Login</Text>

         </View>
          
         <View>
          <TextInput
  placeholder='Enter your email' placeholderTextColor='#888'
 style={{marginTop:53,fontSize:27, height:70,width:330 ,borderRadius:15,backgroundColor:'white'}}>
          </TextInput>

           <TextInput
  placeholder='Enter your Password' placeholderTextColor='#888'
 style={{marginTop:53,fontSize:27, height:70,width:330 ,borderRadius:15,backgroundColor:'white'}}>
          </TextInput>
         </View>
         <View>

         
          <TouchableOpacity  style={{height:74,
    width:160,
    backgroundColor:'#2620d7ff',
    borderRadius:22,
    marginTop:42}}>
             
         <Link href={'/'} > 
         
         <Text style={{  fontSize:42,
    color:'#61d248ff',
  textAlign:'center',
  paddingTop:6,
  fontWeight:'bold'}}>Login
  </Text></Link>
          </TouchableOpacity>
         </View>
 <View style={{paddingVertical:30}}>
  <Text style={{fontSize:22,marginBottom:42}}>Not an account ?  <Link style={{color:'dodgerblue',fontWeight:'bold'}} href={'/Register'}>Register</Link></Text>
 </View>

        </View>


    // <Animated.View 
    // entering={SlideInDown.duration(2000)}
    //     exiting={SlideOutUp.duration(2000)}
    //   // entering={FadeInDown.duration(2000)}
    //   //   exiting={FadeOutDown.duration(2000)}
    // style={{ flex:1,justifyContent:'center',alignItems:'center', backgroundColor:'crimson'}}>
    //   <Text style={{marginTop:33, marginBottom:11,fontSize:32,fontWeight:'bold'}}>About</Text>
    //    {/* <Link href= {'/'} asChild> */}
    //         <Pressable 
    //         onPress={()=>router.push('/')}
    //         style={styles.button} >
    //         <Text style={styles.txt}>Go to Home</Text>
    //          </Pressable>
    //         {/* </Link> */}
    // </Animated.View>
  )
}

export default Login;