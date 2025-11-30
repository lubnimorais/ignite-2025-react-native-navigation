export type RootStackParamList = {
  homeScreen: undefined;
  productScreen: undefined;
};

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
