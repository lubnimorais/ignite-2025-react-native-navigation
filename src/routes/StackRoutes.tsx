import {
  createNativeStackNavigator,
  NativeStackScreenProps,
} from '@react-navigation/native-stack';

import { HomeScreen } from '../app/Home';
import { ProductScreen } from '../app/Product';

export type IStackRoutesList = {
  homeScreen: undefined;
  productScreen: undefined | { id: string };
};

export type IStackRoutesProps<T extends keyof IStackRoutesList> =
  NativeStackScreenProps<IStackRoutesList, T>;

const Stack = createNativeStackNavigator<IStackRoutesList>();

export function StackRoutes() {
  return (
    <Stack.Navigator
      initialRouteName="homeScreen"
      screenOptions={{ headerShown: false }}
    >
      <Stack.Screen name="homeScreen" component={HomeScreen} />
      <Stack.Screen name="productScreen" component={ProductScreen} />
    </Stack.Navigator>
  );
}
