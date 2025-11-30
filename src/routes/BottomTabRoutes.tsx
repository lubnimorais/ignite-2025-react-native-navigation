import {
  createBottomTabNavigator,
  BottomTabScreenProps,
} from '@react-navigation/bottom-tabs';

import { MaterialIcons } from '@expo/vector-icons';

import { HomeScreen } from '../app/Home';
import { ProductScreen } from '../app/Product';

export type IBottomTabRoutesList = {
  homeScreen: undefined;
  productScreen: undefined | { id: string };
};

export type IBottomTabRoutesProps<T extends keyof IBottomTabRoutesList> =
  BottomTabScreenProps<IBottomTabRoutesList, T>;

const BottomTab = createBottomTabNavigator<IBottomTabRoutesList>();

export function BottomTabRoutes() {
  return (
    <BottomTab.Navigator
      initialRouteName="homeScreen"
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#2C46B1',
        tabBarInactiveTintColor: '#444444',
        tabBarLabelPosition: 'beside-icon',
      }}
    >
      <BottomTab.Screen
        name="homeScreen"
        component={HomeScreen}
        options={{
          tabBarLabel: 'Início',
          tabBarIcon: ({ color, size }) => (
            <MaterialIcons name="home" color={color} size={size} />
          ),
        }}
      />
      <BottomTab.Screen
        name="productScreen"
        component={ProductScreen}
        options={{
          tabBarLabel: 'Produto',
          tabBarIcon: ({ color, size }) => (
            <MaterialIcons name="add-circle" color={color} size={size} />
          ),
        }}
      />
    </BottomTab.Navigator>
  );
}
