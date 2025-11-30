import { TouchableOpacity, TouchableOpacityProps } from 'react-native';

import { MaterialIcons } from '@expo/vector-icons';

type IButtonIconProps = TouchableOpacityProps & {
  name: keyof typeof MaterialIcons.glyphMap;
};

export function ButtonIcon({ name, ...rest }: IButtonIconProps) {
  return (
    <TouchableOpacity {...rest} activeOpacity={0.7}>
      <MaterialIcons name={name} size={32} />
    </TouchableOpacity>
  );
}
