import { useEffect, useState } from 'react';
import { Button, FlatList, StyleSheet, TextStyle, View, ViewStyle } from 'react-native';
import uuid from 'react-native-uuid';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { ChecklistItem, ChecklistItemData } from './checklist_item.tsx';
import NewItemModal from './new_item_modal.tsx';

const STORAGE_TODO_ITEMS: string = "todo.items";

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
  const [modalVisible, setModalVisible] = useState(false);
  // Function to show the modal
  const showAddItemModal = () => {
    setModalVisible(true);
  };

  // Function to hide the modal
  const hideAddItemModal = () => {
    setModalVisible(false);
  };
  // Function to handle saving new item
  const handleSaveNewItem = (title: string) => {
    // Create a new empty item
    setItems(prevItems => {
      const updatedItems = [...prevItems, {
        id: uuid.v4(),
        title: title,
        value: false
      }];
      // Save items to storage
      saveItems(updatedItems).catch((error) => {
        console.error("Failed to save items:", error);
      });
      return updatedItems;
    });
  };

  const updateItemValue = (itemId: string, newValue: boolean) => {
    // Update the matching item by id from child to parent
    setItems(prevItems => {
      // Find the matching item and update the checked status
      const updatedItems = prevItems.map(
        item => item.id === itemId ? { ...item, value: newValue } : item
      );
      // Save all data after the change
      saveItems(updatedItems).catch((error) => {
        console.error("Failed to save items:", error);
      });
      return updatedItems;
      }
    );
  };

  const loadItems = async() => {
    // Clear previous items and loads them  from storage
    setItems([]);
    try {
      const storedItems = await AsyncStorage.getItem(STORAGE_TODO_ITEMS);
      if (storedItems) {
        setItems(JSON.parse(storedItems));
      }
    } catch (error) {
      console.error("Error loading items", error);
    }
  }

  const saveItems = async(updatedItems: ChecklistItemData[]) => {
    // Save the items to storage
    try {
      await AsyncStorage.setItem(STORAGE_TODO_ITEMS, JSON.stringify(updatedItems));
    } catch (error) {
      console.error("Error saving items", error);
    }
  }

  const clearItems = async() => {
    // Clear existing items and save the empty list to storage
    const updatedItems: ChecklistItemData[] = [];
    setItems(updatedItems);
    await saveItems(updatedItems);
  }

  useEffect(() => {
    // Load items on the application start
    loadItems().catch((error) => {
      console.error("Failed to load items:", error);
    });
  }, [])

  return (
    <View style={[ChecklistStyle.container, props.style]}>
      <Button title="Clear"
              onPress={clearItems}/>
      <Button title="Reload"
              onPress={loadItems} />
      <Button title="New"
              onPress={showAddItemModal}/>
      <NewItemModal
        visible={modalVisible}
        onClose={hideAddItemModal}
        onSave={handleSaveNewItem}
      />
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
