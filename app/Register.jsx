import { View, Text, TextInput, TouchableOpacity, Alert } from 'react-native'
import React from 'react'
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { Controller, useForm } from 'react-hook-form';
import { GestureHandlerRootView, ScrollView } from 'react-native-gesture-handler';
import { Link } from 'expo-router';

const schema= yup.object().shape({

  Name:yup 
  .string()
  .required('Name is required'),

  email:yup
  .string()
  .required('Email is required')
.email('Please enter valid email')
.matches(/[a-zA-Z0-9._%+-]+@gmail\.com$/,'only gmail allow'),

password:yup 
.string()
.required('Enter your password')
.min(5,'Password must have atleast 5 characters')
,
confirmpassword:yup 
.string()
.required('Confirm your password')
.oneOf([yup.ref('password')],'Password must match')
})

const Register=()=>{

const {

  control,
  handleSubmit,
  onBlur,
  trigger,
  formState :{errors},
  reset
}= useForm({
  resolver: yupResolver(schema)
})

const onsubmit=(data)=>{
  console.log(data);
  Alert.alert('Success','Form submitted successfully');
  reset()
}


return(
  

 <GestureHandlerRootView> 
    <ScrollView>

    <View style={{flex:1,alignItems:'center',backgroundColor:"white"}}>
  
    <Text style={{fontWeight:'bold',fontSize:43,textAlign:'center',paddingTop:'40'}}>Create Account</Text>
 </View>
   
 <View style={{width:'100%',justifyContent:'flex-end',alignItems:"center",backgroundColor:'dodgerblue',borderTopLeftRadius:200,marginTop:40,borderBottomRightRadius:200
 }}>
<Controller 
control={control}
name='Name'
render={({field : {onChange,onBlur,value }}) => (

<View>
  <TextInput  placeholder='Enter your Name' placeholderTextColor='#888'
  value={value}
  onBlur={()=>{
    onBlur()
    trigger('Name')
  }}
  onChangeText={(text)=>{
    onChange(text);
    trigger('Name')
  }}

  style={{marginTop:140,fontSize:27, height:70,width:330 ,borderRadius:15,backgroundColor:'white'}}/>
</View>



)}


/>
{
  errors.Name &&(
    <Text style={{fontWeight:'bold',color:'white',marginTop:11,fontSize:21}}>{errors.Name.message}</Text>
  )
}




<Controller 
control={control}
name='email'
render={({field : {onChange,onBlur,value }}) => (

<View> 
  <TextInput  placeholder='Enter your email address' placeholderTextColor='#868181ff'
  value={value}
    onBlur={()=>{
    onBlur();
    trigger('email')
  }}
   onChangeText={(text)=>{
    onChange(text);
    trigger('email')
  }}
  keyboardType='email-address'
  
  style={{marginTop:53,fontSize:27, height:70,width:330 ,borderRadius:15,backgroundColor:'white'}}></TextInput>
</View>



)}


/>
{
  errors.email &&(
    <Text style={{color:'white',fontWeight:'bold',marginTop:11,fontSize:21}}>{errors.email.message}</Text>  )
}




<Controller 
control={control}
name='password'
render={({field : {onChange,onBlur,value }}) => (

<View> 
  <TextInput  placeholder='Enter your password' placeholderTextColor='#888'
  value={value}
  secureTextEntry
    onBlur={()=>{
    onBlur()
    trigger('password')
  }}
   onChangeText={(text)=>{
    onChange(text);
    trigger('password')
  }}
  
  style={{marginTop:53,fontSize:27, height:70,width:330 ,borderRadius:15,backgroundColor:'white'}}/>
</View>



)}


/>
{
  errors.password &&(
    <Text style={{fontWeight:'bold',color:'white',marginTop:11,fontSize:21,paddingLeft:10}}>{errors.password.message}</Text>
  )
}





<Controller 
control={control}
name='confirmpassword'
render={({field : {onChange,onBlur,value }}) => (

<View> 
  <TextInput  placeholder='Confirm Password' placeholderTextColor='#888'
  value={value}
    onBlur={()=>{
    onBlur()
    trigger('confirmpassword')
  }}
   onChangeText={(text)=>{
    onChange(text);
    trigger('confirmpassword')
  }}
 secureTextEntry
  style={{marginTop:53,fontSize:27, height:70,width:330 ,borderRadius:15,backgroundColor:'white'}}/>
</View>



)}


/>
{
  errors.confirmpassword &&(
    <Text style={{fontWeight:'bold',color:'white',marginTop:11,fontSize:21,textAlign:''}}>{errors.confirmpassword.message}</Text>
  )
}



 <View>
  <TouchableOpacity onPress={handleSubmit(onsubmit)} style={{marginBottom:45,height:75,width:200,backgroundColor:'navy',marginTop:70 ,borderRadius:16 }}>
    
    <Text  style={{textAlign:'center',fontSize:31,color:'white',paddingTop:'13',fontWeight:'bold'}}>Submit</Text></TouchableOpacity>
 </View>
 
 <View style={{paddingBottom:70}}>
  <Text style={{fontSize:22,marginBottom:42}}>Already account ?  <Link style={{color:'#ff0606f8',fontWeight:'900'}} href={'/Login'}>Login</Link></Text>
 </View>
 </View>
 
  </ScrollView>
  </GestureHandlerRootView>
 
 
) 
}


export default Register;