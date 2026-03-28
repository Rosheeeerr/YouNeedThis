// import { StatusBar } from 'expo-status-bar';
// import { View, StyleSheet, ImageBackground, Text, Image } from 'react-native';

// export default function ThreeScreen() {
//   return (
//     <ImageBackground 
//       style={styles.container}
//       source={require('./assets/AppImage/Statue.png')}>

//       <View style={styles.general}>
//         <View style={styles.nav}>
//           <Image source={require('./assets/AppImage/Group.png')}/>
//           <Image source={require('./assets/AppImage/ChokoBoy.png')}/>
//         </View>

//         <View style={styles.madeContainer}>
//           <View style={styles.pereverTxt}>
//             <Image source={require('./assets/AppImage/fb tw ins.png')}/>
//           </View>

//           <View style={styles.butCircl}>
//             <View style={styles.butCirclCon}>
//               <View style={styles.dopCon}>
//                 <Image source={require('./assets/AppImage/Group 315.png')}/>
//                 <Text style={styles.txt}>Promises Made,</Text>
//                 <Text style={styles.txt}>Promises Kept</Text>
//               </View>
//             </View>
//           </View>
//         </View>
//       </View>

    
//       <View style={styles.bottomCon}>

//         <View style={styles.txtContainer}>
//           <Text style={styles.headone}>Contribute Today!</Text>
//           <Text style={styles.headtwo}>Join trump</Text>
//         </View>

//         <View style={styles.pricesCon}>

//           <View style={styles.conOne}>
//               <View style={styles.countsBut}><Text style={styles.headone}>10$</Text></View>
//               <View style={styles.countsBut}><Text style={styles.headone}>25$</Text></View>
//           </View>
//           <View style={styles.conOne}>
//               <View style={styles.countsBut}><Text style={styles.headone}>50$</Text></View>
//               <View style={styles.countsBut}><Text style={styles.headone}>100$</Text></View>
//           </View>
//         <View style={styles.butCon}>
//             <button style={styles.butone}>Donate</button>
//         </View>
//         </View>
        
//       </View>

//     </ImageBackground>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     width: '100%',
//     height: '100%',
//   },
//   general: {
//     width: '85%',
//     height: '95%',
//     alignSelf: 'center', // центрируем контент
//   },
//   nav: {
//     width: '100%',
//     height:'57px',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     flexDirection: 'row'
//   },
//   txt: {
//     color: 'white',
//     fontSize: 18,
//     fontWeight: 'bold',
//     textAlign: 'center'
//   },
//   madeContainer: {
//     width: '100%',
//     height: '60%',
//     flexDirection: 'row'
//   },
//   pereverTxt: {
//     width: '10%',
//     height: '80%',
//     justifyContent: 'center',
//     alignItems: 'center'
//   },
//   butCircl: {
//     width: '90%',
//     height: '90%',
//     justifyContent: 'flex-end'
//   },
//   butCirclCon: {
//     width: '100%',
//     height: '80%',
//     alignItems: 'center',
//     justifyContent: 'center'
//   },
//   dopCon: {
//     alignItems: 'center',
//     justifyContent: 'center'
//   },
//   bottomCon: {
//     width: '100%', 
//     height: '40%',
//     backgroundColor: '#41576D',
//     position: 'absolute', 
//     bottom: 0,
//     borderTopLeftRadius:'30px',   
//     borderTopRightRadius:'30px',
//     alignItems:'center'
//   },
//   txtContainer:{
//     width: '100%', 
//     height: '20%',
//     // backgroundColor:'red',
//     zIndex:1,
//     justifyContent:'center',
//     alignItems:'center'
//   },
//   headone:{
//     fontSize: 18,
//     color:'white',
//     fontWeight: 'bold'
//   },
//   headtwo:{
//     fontSize: 18,
//     color:'#58718B',
//     fontWeight: 'bold'
//   },
//   pricesCon:{
//     width:'85%',
//     height:'50%',
//     // backgroundColor:'red'
//   },
//   conOne:{
//     width:'100%',
//     height:'50%',
//     // backgroundColor:'yellow',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     flexDirection: 'row'
//   },
//   countsBut:{
//     width:"45%",
//     height:"70%",
//     borderRadius:"200px",
//     borderStyle:'solid',
//     borderColor:'#5C738A',
//     borderWidth:"2px",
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
//     backgroundColor:'#CE0414',
//     border:'none',
//     borderRadius:'20px',
//     color:'white',
//     fontSize: 18,
//     fontWeight: 'bold'
//   },
// });

import { View, StyleSheet, ImageBackground, Text, Image, TouchableOpacity } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from './App';

type ThreeScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Three'>;
};

export default function ThreeScreen({ navigation }: ThreeScreenProps) {
  return (
    <ImageBackground 
      style={styles.container}
      source={require('./assets/AppImage/Statue.png')}>

      <View style={styles.general}>
        <View style={styles.nav}>
          <Image source={require('./assets/AppImage/Group.png')} />
          <Image source={require('./assets/AppImage/ChokoBoy.png')} />
        </View>

        <View style={styles.madeContainer}>
          <View style={styles.pereverTxt}>
            <Image source={require('./assets/AppImage/fb tw ins.png')} />
          </View>

          <View style={styles.butCircl}>
            <View style={styles.butCirclCon}>
              <View style={styles.dopCon}>
                <Image source={require('./assets/AppImage/Group 315.png')} />
                <Text style={styles.txt}>Promises Made,</Text>
                <Text style={styles.txt}>Promises Kept</Text>
              </View>
            </View>
          </View>
        </View>
      </View>

      <View style={styles.bottomCon}>
        <View style={styles.txtContainer}>
          <Text style={styles.headone}>Contribute Today!</Text>
          <Text style={styles.headtwo}>Join trump</Text>
        </View>

        <View style={styles.pricesCon}>
          <View style={styles.conOne}>
            <TouchableOpacity style={styles.countsBut}>
              <Text style={styles.headone}>10$</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.countsBut}>
              <Text style={styles.headone}>25$</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.conOne}>
            <TouchableOpacity style={styles.countsBut}>
              <Text style={styles.headone}>50$</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.countsBut}>
              <Text style={styles.headone}>100$</Text>
            </TouchableOpacity>
          </View>
          
          <View style={styles.butCon}>
            <TouchableOpacity 
              style={styles.butone}
              onPress={() => navigation.navigate('General')} 
            >
              <Text style={styles.buttonText}>Donate</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  general: {
    width: '85%',
    height: '95%',
    alignSelf: 'center',
  },
  nav: {
    width: '100%',
    height: 57,
    justifyContent: 'space-between',
    alignItems: 'center',
    flexDirection: 'row',
  },
  txt: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  madeContainer: {
    width: '100%',
    height: '60%',
    flexDirection: 'row',
  },
  pereverTxt: {
    width: '10%',
    height: '80%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  butCircl: {
    width: '90%',
    height: '90%',
    justifyContent: 'flex-end',
  },
  butCirclCon: {
    width: '100%',
    height: '80%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dopCon: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  bottomCon: {
    width: '100%',
    height: '40%',
    backgroundColor: '#41576D',
    position: 'absolute',
    bottom: 0,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    alignItems: 'center',
  },
  txtContainer: {
    width: '100%',
    height: '20%',
    zIndex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headone: {
    fontSize: 18,
    color: 'white',
    fontWeight: 'bold',
  },
  headtwo: {
    fontSize: 18,
    color: '#58718B',
    fontWeight: 'bold',
  },
  pricesCon: {
    width: '85%',
    height: '50%',
  },
  conOne: {
    width: '100%',
    height: '50%',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexDirection: 'row',
  },
  countsBut: {
    width: '45%',
    height: '70%',
    borderRadius: 200,
    borderStyle: 'solid',
    borderColor: '#5C738A',
    borderWidth: 2,
    justifyContent: 'center',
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
    backgroundColor: '#CE0414',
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