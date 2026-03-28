// import { StatusBar } from 'expo-status-bar';
// import { View, StyleSheet, ImageBackground,Text,Image } from 'react-native';

// export default function SecondPage() {
//   return (
//     <View style={styles.container}>
//       <View style={styles.general}>

//           <View style={styles.sliderGen}>
//             <View style={styles.subContainer}>
              
//                 <View style={styles.subContainerContent}>

//                   <View style={styles.nav}>
//                       <Text style={styles.txt}>TRUMP</Text>
//                       <Image source={require('./assets/AppImage/ChokoBoy.png')}/>
//                   </View>

//                   <View style={styles.sliderCepka}>
//                     <View style={styles.sliderStuff}>

//                       <View style={styles.partOne}>
//                         <Text style={styles.headone}>Official Make America</Text>
//                         <Text style={styles.headone}>Great Again 45th</Text>
//                       </View>
                      
//                       <Text style={styles.headtwo}>President Hat - Red</Text>

//                     </View>
//                     <View style={styles.imageSlider}>
//                       <Image style={styles.imageSliderOne} source={require('./assets/AppImage/Group 317.png')}/>
//                       <Image style={styles.imageSliderTwo} source={require('./assets/AppImage/Sale.png')}/>
//                       <Image style={styles.imageSliderThree} source={require('./assets/AppImage/SaleTwo.png')}/>
//                     </View>

//                   <View style={styles.containerPrice}>
//                       <Text style={styles.PriceOne}>$34.00</Text>
//                       <Text style={styles.PriceTwo}>$30.00</Text>
//                   </View>

//                   </View>
                  
//                 </View>


//             </View>
//           </View>
          
//           <View style={styles.spicok}>
            
//             <View style={styles.spicokStuff}>

//               <View style={styles.stuffOne}>
//                 <Text style={styles.txtStuff}>Embroidered 45 on right side</Text>
//                 <Text style={styles.txtStuff}>Embroidered Trump 2020 logo on back</Text>
//               </View>
//               <View style={styles.stuffOne}>
//                 <Text style={styles.txtStuff}>Plastic Snap Closure</Text>
//                 <Text style={styles.txtStuff}>Proudly Made in USA</Text>
//               </View>

//             </View>

//             <View style={styles.countsCont}>
//                 <Text style={styles.headone}>QTY</Text>
//                 <View style={styles.countsBut}><Text style={styles.headone}>1</Text><Image source={require('./assets/AppImage/Vector.png')}/></View>
//             </View>

//             <View style={styles.butCon}>
//                 <button style={styles.butone}>ADD TO CART</button>
//             </View>

//           </View>


//       </View>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     width: '100%',
//     height: '100%',
//     justifyContent:'center',
//     alignItems:'center',
//   },
//   general:{
//     width: '100%',
//     height: '100%',
//     backgroundColor:'#F3F3F3',
//     alignItems:'center'
//   },
//   sliderGen:{
//     width: '100%',
//     height: '467px',
//     backgroundColor:'white',
//     borderBottomLeftRadius:'30px',   
//     borderBottomRightRadius:'30px',
//     alignItems:'center',
//     justifyContent:'center'
//   },
//   subContainer:{
//     width: '85%',
//     height: '95%',
//     // backgroundColor:'red'
//   },
//   subContainerContent:{
//     width:'100%',
//     height:'95%',
//     // backgroundColor:'green'
//   },
//   nav:{
//     width:'100%',
//     height:24,
//     justifyContent:'space-between',
//     alignItems:'center',
//     flexDirection: 'row'
//   },
//   txt:{
//     color:'#CD0012',
//     fontSize: 18,
//     fontWeight: 'bold'
//   },
//   sliderCepka:{
//     width:'100%',
//     height:'420px',
//     // backgroundColor:"red"
//   },
//   sliderStuff:{
//     width:'100%',
//     height:'80px',
//     // backgroundColor:'pink',
//     justifyContent:'space-between',
//     alignItems:"center"
//   },
//   headone:{
//     fontSize: 18,
//     color:'#304254',
//     fontWeight: 'bold'
//   },
//   headtwo:{
//   fontSize: 18,
//   color:'#B5B5B5',
//   fontWeight: 'bold'
//   },
//   partOne:{
//     width:'100%',
//     height:'60%',
//     // backgroundColor:'green',
//     justifyContent:'space-evenly',
//     alignItems:'center',
//     flexDirection:'column'
//   },
//   imageSlider:{
//     width:'100%',
//     height:'290px',
//     // backgroundColor:'violet',
//     justifyContent:'space-between',
//     flexDirection: 'row',
//     alignItems:'center'
//   },
//   imageSliderTwo:{
//     width:'70%',
//     height:'85%'
//   },
//   imageSliderThree:{
//     width:'20%',
//     height:'100%'
//   },
//   containerPrice:{
//     width:'100%',
//     height:'50px',
//     // backgroundColor:'violet',
//     alignItems:'center',
//     justifyContent:'center'
//   },
//   PriceOne:{
//     color:'rgba(210, 0, 17, 1)',
//     fontSize: 12,
//     fontWeight: 'bold'
//   },
//   PriceTwo:{
//     color:'rgba(48, 66, 84, 1)',
//     fontSize: 18,
//     fontWeight: 'bold'
//   },
//   spicok:{
//     width:'85%',
//     height:'400px',
//     // backgroundColor:"red",
//     alignItems:"center"
//   },
//   spicokStuff:{
//     width:'100%',
//     height:'200px',
//     // backgroundColor:"yellow"
//   },
//   stuffOne:{
//     width:'100%',
//     height:'50%',
//     justifyContent:'space-between',
//     flexDirection: 'row',
//     alignItems:'center'
//   },
//   txtStuff:{
//     color:'#99A2AB',
//     fontSize: 18,
//     fontWeight: 'bold',
//     width:'40%'
//   },
//   countsCont:{
//     width:'60%',
//     height:'100px',
//     // backgroundColor:'pink',
//     justifyContent:'space-between',
//     flexDirection: 'row',
//     alignItems:'center'
//   },
//   countsBut:{
//     width:"70%",
//     height:"50%",
//     borderRadius:"200px",
//     borderStyle:'solid',
//     borderColor:'gray',
//     borderWidth:"1px",
//     justifyContent:'space-evenly',
//     flexDirection: 'row',
//     alignItems:'center'
//   },
//   butCon:{
//     width:'100%',
//     height:'90px',
//     // backgroundColor:'violet',
//     justifyContent:"center"
//   },
//    butone:{
//     width:'100%',
//     height:'70px',
//     backgroundColor:'rgba(68, 91, 114, 1)',
//     border:'none',
//     borderRadius:'20px',
//     color:'white',
//     fontSize: 18,
//     fontWeight: 'bold'
//   },
// });

import { View, StyleSheet, Text, Image, TouchableOpacity } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from './App';

type SecondPageProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Second'>;
};

export default function SecondPage({ navigation }: SecondPageProps) {
  return (
    <View style={styles.container}>
      <View style={styles.general}>
        <View style={styles.sliderGen}>
          <View style={styles.subContainer}>
            <View style={styles.subContainerContent}>
              <View style={styles.nav}>
                <Text style={styles.txt}>TRUMP</Text>
                <Image source={require('./assets/AppImage/ChokoBoy.png')} style={styles.icon} />
              </View>

              <View style={styles.sliderCepka}>
                <View style={styles.sliderStuff}>
                  <View style={styles.partOne}>
                    <Text style={styles.headone}>Official Make America</Text>
                    <Text style={styles.headone}>Great Again 45th</Text>
                  </View>
                  <Text style={styles.headtwo}>President Hat - Red</Text>
                </View>
                
                <View style={styles.imageSlider}>
                  <Image style={styles.imageSliderOne} source={require('./assets/AppImage/Group 317.png')} />
                  <Image style={styles.imageSliderTwo} source={require('./assets/AppImage/Sale.png')} />
                  <Image style={styles.imageSliderThree} source={require('./assets/AppImage/SaleTwo.png')} />
                </View>

                <View style={styles.containerPrice}>
                  <Text style={styles.PriceOne}>$34.00</Text>
                  <Text style={styles.PriceTwo}>$30.00</Text>
                </View>
              </View>
            </View>
          </View>
        </View>
        
        <View style={styles.spicok}>
          <View style={styles.spicokStuff}>
            <View style={styles.stuffOne}>
              <Text style={styles.txtStuff}>Embroidered 45 on right side</Text>
              <Text style={styles.txtStuff}>Embroidered Trump 2020 logo on back</Text>
            </View>
            <View style={styles.stuffOne}>
              <Text style={styles.txtStuff}>Plastic Snap Closure</Text>
              <Text style={styles.txtStuff}>Proudly Made in USA</Text>
            </View>
          </View>

          <View style={styles.countsCont}>
            <Text style={styles.headone}>QTY</Text>
            <View style={styles.countsBut}>
              <Text style={styles.headone}>1</Text>
              <Image source={require('./assets/AppImage/Vector.png')} />
            </View>
          </View>

          <View style={styles.butCon}>
            <TouchableOpacity 
              style={styles.butone}
              onPress={() => navigation.navigate('Three')}
            >
              <Text style={styles.buttonText}>ADD TO CART</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  general: {
    width: '100%',
    height: '100%',
    backgroundColor: '#F3F3F3',
    alignItems: 'center',
  },
  sliderGen: {
    width: '100%',
    height: 467,
    backgroundColor: 'white',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  subContainer: {
    width: '85%',
    height: '95%',
  },
  subContainerContent: {
    width: '100%',
    height: '95%',
  },
  nav: {
    width: '100%',
    height: 24,
    justifyContent: 'space-between',
    alignItems: 'center',
    flexDirection: 'row',
  },
  txt: {
    color: '#CD0012',
    fontSize: 18,
    fontWeight: 'bold',
  },
  icon: {
    width: 24,
    height: 24,
  },
  sliderCepka: {
    width: '100%',
    height: 420,
  },
  sliderStuff: {
    width: '100%',
    height: 80,
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headone: {
    fontSize: 18,
    color: '#304254',
    fontWeight: 'bold',
  },
  headtwo: {
    fontSize: 18,
    color: '#B5B5B5',
    fontWeight: 'bold',
  },
  partOne: {
    width: '100%',
    height: '60%',
    justifyContent: 'space-evenly',
    alignItems: 'center',
    flexDirection: 'column',
  },
  imageSlider: {
    width: '100%',
    height: 290,
    justifyContent: 'space-between',
    flexDirection: 'row',
    alignItems: 'center',
  },
  imageSliderTwo: {
    width: '70%',
    height: '85%',
  },
  imageSliderThree: {
    width: '20%',
    height: '100%',
  },
  containerPrice: {
    width: '100%',
    height: 50,
    alignItems: 'center',
    justifyContent: 'center',
  },
  PriceOne: {
    color: 'rgba(210, 0, 17, 1)',
    fontSize: 12,
    fontWeight: 'bold',
  },
  PriceTwo: {
    color: 'rgba(48, 66, 84, 1)',
    fontSize: 18,
    fontWeight: 'bold',
  },
  spicok: {
    width: '85%',
    height: 400,
    alignItems: 'center',
  },
  spicokStuff: {
    width: '100%',
    height: 200,
  },
  stuffOne: {
    width: '100%',
    height: '50%',
    justifyContent: 'space-between',
    flexDirection: 'row',
    alignItems: 'center',
  },
  txtStuff: {
    color: '#99A2AB',
    fontSize: 18,
    fontWeight: 'bold',
    width: '40%',
  },
  countsCont: {
    width: '60%',
    height: 100,
    justifyContent: 'space-between',
    flexDirection: 'row',
    alignItems: 'center',
  },
  countsBut: {
    width: '70%',
    height: '50%',
    borderRadius: 200,
    borderStyle: 'solid',
    borderColor: 'gray',
    borderWidth: 1,
    justifyContent: 'space-evenly',
    flexDirection: 'row',
    alignItems: 'center',
  },
  butCon: {
    width: '100%',
    height: 90,
    justifyContent: 'center',
  },
  butone: {
    width: '100%',
    height: 70,
    backgroundColor: 'rgba(68, 91, 114, 1)',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
});