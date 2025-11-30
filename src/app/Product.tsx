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

// type IProductScreenProps = NativeStackScreenProps<
//   IStackRoutesList,
//   'productScreen'
// >;

export function ProductScreen({
  navigation,
  route,
}: IDrawerTabRoutesProps<'productScreen'>) {
  // const navigation = useNavigation();

  return (
    <View style={{ flex: 1, padding: 32, paddingTop: 54 }}>
      <Header>
        <ButtonIcon
          name="arrow-circle-left"
          onPress={() => navigation.goBack()}
        />

        <Title>Product {route.params?.id}</Title>
      </Header>
    </View>
  );
}
