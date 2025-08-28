import { StyleSheet, Text, View, ViewStyle } from 'react-native';
import CheckBox from '@react-native-community/checkbox';

export interface ChecklistItemData {
  id: string,
  title: string,
  value: boolean
}

interface ChecklistItemProps {
  title: string,
  value: boolean
  item: ChecklistItemData
  style?: ViewStyle
  styleText?: ViewStyle
  styleCheckBox?: ViewStyle,
  onValueChange: (id: string, state: boolean) => void,
}

const ChecklistItemStyle = StyleSheet.create({
  container: {
    flexDirection: "row",
    borderStyle: "solid",
    borderWidth: 1,
    borderRadius: 10,
    margin: 4,
  },
  checkbox: {
  },
  text: {
    flexGrow: 1,
    verticalAlign: "middle",
    color: "purple",
    fontWeight: "bold",
  }
});

export function ChecklistItem(props: ChecklistItemProps) {
  const toggleValue = () => {
    // Change checked value for item
    props.onValueChange(props.item.id, !props.item.value);
  }

  return (
    <View style={[ChecklistItemStyle.container, props.style]}>
      <CheckBox value={props.value}
                onValueChange={toggleValue}
                style={[ChecklistItemStyle.checkbox, props.styleCheckBox]}/>
      <Text onPress={toggleValue}
            style={[ChecklistItemStyle.text, props.styleText]}>{props.title}</Text>
    </View>
  );
}
