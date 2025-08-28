import { useState } from 'react';
import { Button, FlatList, StyleSheet, TextStyle, View, ViewStyle } from 'react-native';

import { ChecklistItem, ChecklistItemData } from './checklist_item.tsx';

interface ChecklistProps {
  style?: ViewStyle
  styleRow?: ViewStyle
  styleCheckBox?: ViewStyle
  styleText?: TextStyle
}

const ChecklistStyle = StyleSheet.create({
  container: {
    height: "100%"
  }
});

export function Checklist(props: ChecklistProps) {
  const [items, setItems] = useState<ChecklistItemData[]>([])

  const updateItemValue = (itemId: string, newValue: boolean) => {
    // Update the matching item by id from child to parent
    setItems(prevItems => {
      // Find the matching item and update the checked status
      const updatedItems = prevItems.map(
        item => item.id === itemId ? { ...item, value: newValue } : item
      );
      return updatedItems;
      }
    );
  };

  const clearItems = async() => {
    // Clear existing items
    const updatedItems: ChecklistItemData[] = [];
    setItems(updatedItems);
  }

  return (
    <View style={[ChecklistStyle.container, props.style]}>
      <Button title="Clear"
              onPress={clearItems}/>
      <FlatList
          data={items}
          renderItem={({item}) => (
              <ChecklistItem key={item.id}
                             title={item.title}
                             value={item.value}
                             item={item}
                             style={props.styleRow}
                             styleCheckBox={props.styleCheckBox}
                             styleText={props.styleText}
                             onValueChange={updateItemValue}
              />
          )}
      />
    </View>
  )
}
