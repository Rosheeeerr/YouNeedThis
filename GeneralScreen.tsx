// import { StatusBar } from 'expo-status-bar';
// import { View, StyleSheet, ImageBackground,Text,Image } from 'react-native';

// export default function GeneralScreen() {
//   return (
//     <ImageBackground 
//       style={styles.container}
//       source={require('./assets/AppImage/BackTrump.png')}>

//       <View style={styles.general}>

//           <View style={styles.nav}>
//             <Text style={styles.txt}>TRUMP</Text>
//             <Image 
//             source={require('./assets/AppImage/Union.png')}/>
//           </View>

//           <View style={styles.heading}>
//               <Text style={styles.txt}>TOGETHER, WE ARE</Text>
//               <Text style={styles.txt}>REBUILDING OUR NATION</Text>
//           </View>

//           <View style={styles.buttons}> 
//               <View style={styles.gencon}>
//                   <button style={styles.butone}>CONTRIBUTE</button>
//                   <button style={styles.buttwo}><Image style={styles.imgb} source={require('./assets/AppImage/Key.png')}/></button>
//               </View>
//           </View>

//       </View>

//     </ImageBackground>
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
//     width: '85%',
//     height: '95%',
//     // backgroundColor:'red'
//   },
//   nav:{
//     width:'100%',
//     height:20,
//     justifyContent:'space-between',
//     alignItems:'center',
//     flexDirection: 'row'
//   },
//   txt:{
//     color:'white',
//     fontSize: 18,
//     fontWeight: 'bold'
//   },
//   heading:{
//     width:'100%',
//     height:'75px',
//     alignItems:'center',
//     justifyContent:'flex-end'
//   },
//   buttons:{
//     width:'100%',
//     height:'85%',
//     // backgroundColor:'blue',
//     justifyContent:'flex-end'
//   },
//   gencon:{
//     width:'100%',
//     height:'70px',
//     // backgroundColor:'red',
//     justifyContent:'space-between',
//     flexDirection: 'row'
//   },
//   butone:{
//     width:'245px',
//     height:'70px',
//     backgroundColor:'rgba(68, 91, 114, 1)',
//     border:'none',
//     borderRadius:'20px',
//     color:'white',
//     fontSize: 18,
//     fontWeight: 'bold'
//   },
//   buttwo:{
//     width:'73px',
//     height:'70px',
//     backgroundColor:'rgba(212, 0, 17, 1)',
//     border:'none',
//     borderRadius:'20px',
//     color:'white',
//     fontSize: 18,
//     fontWeight: 'bold'
//   },
//   imgb:{
//     marginLeft:'35%'
//   }
// });
import { View, StyleSheet, ImageBackground, Text, Image, TouchableOpacity } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from './App';

type GeneralScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'General'>;
};

export default function GeneralScreen({ navigation }: GeneralScreenProps) {
  return (
    <ImageBackground 
      style={styles.container}
      source={require('./assets/AppImage/BackTrump.png')}>

      <View style={styles.general}>
        <View style={styles.nav}>
          <Text style={styles.txt}>TRUMP</Text>
          <Image 
            source={require('./assets/AppImage/Union.png')}
            style={styles.icon}
          />
        </View>

        <View style={styles.heading}>
          <Text style={styles.txt}>TOGETHER, WE ARE</Text>
          <Text style={styles.txt}>REBUILDING OUR NATION</Text>
        </View>

        <View style={styles.buttons}> 
          <View style={styles.gencon}>
            <TouchableOpacity 
              style={styles.butone}
              onPress={() => navigation.navigate('Second')}
            >
              <Text style={styles.buttonText}>CONTRIBUTE</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.buttwo}
              onPress={() => navigation.navigate('Second')}
            >
              <Image 
                style={styles.imgb} 
                source={require('./assets/AppImage/Key.png')}
              />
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
    justifyContent: 'center',
    alignItems: 'center',
  },
  general: {
    width: '85%',
    height: '95%',
  },
  nav: {
    width: '100%',
    height: 20,
    justifyContent: 'space-between',
    alignItems: 'center',
    flexDirection: 'row',
  },
  txt: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  heading: {
    width: '100%',
    height: 75,
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  buttons: {
    width: '100%',
    height: '85%',
    justifyContent: 'flex-end',
  },
  gencon: {
    width: '100%',
    height: 70,
    justifyContent: 'space-between',
    flexDirection: 'row',
  },
  butone: {
    width: 245,
    height: 70,
    backgroundColor: 'rgba(68, 91, 114, 1)',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttwo: {
    width: 73,
    height: 70,
    backgroundColor: 'rgba(212, 0, 17, 1)',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  icon: {
    width: 24,
    height: 24,
  },
  imgb: {
    width: 30,
    height: 30,
  },
});