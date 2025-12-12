import React from 'react'
import { ScrollView, StyleSheet, Text, Image} from 'react-native'
import {images} from '@/constants/images';
import {SafeAreaView} from "react-native-safe-area-context";

const Signin = () => {
  return (
      <SafeAreaView>
          <ScrollView>
              <Image source={images.rankingGradient} />
          </ScrollView>
      </SafeAreaView>
  )
}

export default Signin

