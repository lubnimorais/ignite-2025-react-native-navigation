import { NavigationContainer } from '@react-navigation/native';
import { DrawerTabRoutes } from './DrawerTabRoutes';

// import { StackRoutes } from './StackRoutes';
// import { BottomTabRoutes } from './BottomTabRoutes';

export function Routes() {
  return (
    <NavigationContainer>
      {/* <StackRoutes /> */}
      {/* <BottomTabRoutes /> */}
      <DrawerTabRoutes />
    </NavigationContainer>
  );
}
