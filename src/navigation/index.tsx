import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from './types';

import { HomeScreen } from '../screens/HomeScreen';
import { CreateScreen } from '../screens/CreateScreen';
import { CourseDetailScreen } from '../screens/CourseDetailScreen';
import { CardsScreen } from '../screens/CardsScreen';
import { ProcessScreen } from '../screens/ProcessScreen';
import { ExamplesScreen } from '../screens/ExamplesScreen';
import { QuizScreen } from '../screens/QuizScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

export const RootNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator 
        initialRouteName="Home"
        screenOptions={{
          headerShown: false,
          animation: 'slide_from_right',
        }}
      >
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen 
          name="Create" 
          component={CreateScreen} 
          options={{ presentation: 'modal' }}
        />
        <Stack.Screen name="CourseDetail" component={CourseDetailScreen} />
        <Stack.Screen name="Cards" component={CardsScreen} />
        <Stack.Screen name="Process" component={ProcessScreen} />
        <Stack.Screen name="Examples" component={ExamplesScreen} />
        <Stack.Screen 
          name="Quiz" 
          component={QuizScreen}
          options={{ presentation: 'fullScreenModal' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};