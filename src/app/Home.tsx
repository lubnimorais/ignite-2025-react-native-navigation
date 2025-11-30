import { View } from 'react-native';

// import { useNavigation } from '@react-navigation/native';
// import { NativeStackScreenProps } from '@react-navigation/native-stack';

// import { IStackRoutesList } from '../routes/StackRoutes';
// import { IStackRoutesProps } from '../routes/StackRoutes';
// import { IBottomTabRoutesProps } from '../routes/BottomTabRoutes';
import { IDrawerTabRoutesProps } from '../routes/DrawerTabRoutes';

import { Header } from '../components/Header';
import { Title } from '../components/Title';
import { ButtonIcon } from '../components/ButtonIcon';

// type IHomeScreenProps = NativeStackScreenProps<IStackRoutesList, 'homeScreen'>;

export function HomeScreen({
  navigation,
}: IDrawerTabRoutesProps<'homeScreen'>) {
  // const navigation = useNavigation();

  return (
    <View style={{ flex: 1, padding: 32, paddingTop: 54 }}>
      <Header>
        <ButtonIcon name="menu" onPress={() => navigation.toggleDrawer()} />

        <Title>Home</Title>

        <ButtonIcon
          name="add-circle"
          onPress={() => navigation.navigate('productScreen', { id: '7' })}
        />

        {/* TOGGLE DRAWER */}
      </Header>
    </View>
  );
}
