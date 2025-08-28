import React, { useState } from 'react';
import { Alert, Modal, Pressable, StyleSheet, Text,  TextInput, View } from 'react-native';

interface NewItemModalProps {
  visible: boolean;
  onClose: () => void;
  onSave: (title: string) => void;
}

export function NewItemModal(props: NewItemModalProps) {
  const [title, setTitle] = useState('');

  const handleSave = () => {
    if (title.trim() === '') {
      Alert.alert('Error', 'Please enter a title');
      return;
    }

    props.onSave(title.trim());
    setTitle('');
    props.onClose();
  };

  const handleCancel = () => {
    setTitle('');
    props.onClose();
  };

  return (
    <Modal visible={props.visible}
           transparent={true}
           onRequestClose={props.onClose}>
      <View style={styles.overlay}>
        <View style={styles.modalContainer}>
          <Text style={styles.title}>Add New Item</Text>

          <TextInput
            style={styles.textInput}
            placeholder="Enter item title..."
            value={title}
            onChangeText={setTitle}
            autoFocus={true}
            multiline={false}
            returnKeyType="done"
            onSubmitEditing={handleSave}
          />

          <View style={styles.buttonContainer}>
            <Pressable onPress={handleCancel}
                              style={[styles.button, styles.cancelButton]}>
              <Text style={styles.cancelButtonText}>Cancel</Text>
            </Pressable>

            <Pressable onPress={handleSave}
                              style={[styles.button, styles.saveButton]}>
              <Text style={styles.saveButtonText}>Save</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    width: '85%',
    maxWidth: 400,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#333',
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#f9f9f9',
    marginBottom: 20,
    minHeight: 44,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  button: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: 'center',
  },
  cancelButton: {
    backgroundColor: '#f0f0f0',
    borderWidth: 1,
    borderColor: '#ddd',
  },
  saveButton: {
    backgroundColor: '#007AFF',
  },
  cancelButtonText: {
    color: '#666',
    fontSize: 16,
    fontWeight: '500',
  },
  saveButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default NewItemModal;
