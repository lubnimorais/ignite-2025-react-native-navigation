import {
  createDrawerNavigator,
  DrawerScreenProps,
} from '@react-navigation/drawer';

import { MaterialIcons } from '@expo/vector-icons';

import { HomeScreen } from '../app/Home';
import { ProductScreen } from '../app/Product';

export type IDrawerTabRoutesList = {
  homeScreen: undefined;
  productScreen: undefined | { id: string };
};

export type IDrawerTabRoutesProps<T extends keyof IDrawerTabRoutesList> =
  DrawerScreenProps<IDrawerTabRoutesList, T>;

const Drawer = createDrawerNavigator<IDrawerTabRoutesList>();

export function DrawerTabRoutes() {
  return (
    <Drawer.Navigator
      initialRouteName="homeScreen"
      screenOptions={{
        headerShown: false,
        drawerActiveTintColor: '#2C46B1',
        drawerInactiveTintColor: '#444444',
      }}
    >
      <Drawer.Screen
        name="homeScreen"
        component={HomeScreen}
        options={{
          drawerLabel: 'Início',
          drawerIcon: ({ color, size }) => (
            <MaterialIcons name="home" color={color} size={size} />
          ),
        }}
      />
      <Drawer.Screen
        name="productScreen"
        component={ProductScreen}
        options={{
          drawerLabel: 'Produto',
          drawerIcon: ({ color, size }) => (
            <MaterialIcons name="add-circle" color={color} size={size} />
          ),
        }}
      />
    </Drawer.Navigator>
  );
}
