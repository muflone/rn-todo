import { StatusBar, StyleSheet, useColorScheme } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import AsyncStorageDevTools from 'react-native-async-storage-devtools';

import { Checklist } from './components/checklist.tsx';

const ChecklistStyles = StyleSheet.create({
  container: {
  },
  row: {
  },
  text: {
  }
});

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <Checklist style={ChecklistStyles.container}
                 styleRow={ChecklistStyles.row}
                 styleText={ChecklistStyles.text}
      />
      <AsyncStorageDevTools />
    </SafeAreaProvider>
  );
}

export default App;
