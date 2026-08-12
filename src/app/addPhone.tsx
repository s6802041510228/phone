import api from '@/utils/crud-api';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
    KeyboardAvoidingView,
    Platform,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { RadioButton } from 'react-native-paper';
import { v4 as uuidv4 } from 'uuid';

export default function AddPhone() {
  const router = useRouter();

  const [name, setName] = useState('');
  const [sect, setSect] = useState('');
  const [tel, setTel] = useState('');

  const addPhone = async () => {
    if (name.trim() === '' || sect === '' || tel.trim() === '') {
      return;
    }

    const phone = {
      id: uuidv4(),
      name: name,
      sect: sect,
      tel: tel,
    };

    try {
      await api.post('phones', phone);

      setName('');
      setSect('');
      setTel('');

      router.replace('/');
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContainer}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.header}>
            <View style={styles.iconCircle}>
              <Text style={styles.headerIcon}>📱</Text>
            </View>

            <Text style={styles.title}>Add New Phone</Text>

            <Text style={styles.subtitle}>
              Enter contact information below
            </Text>
          </View>

          <View style={styles.card}>
            <View style={styles.inputGroup}>
              <Text style={styles.label}>👤 Name</Text>

              <TextInput
                style={styles.input}
                value={name}
                onChangeText={setName}
                placeholder="Enter your name"
                placeholderTextColor="#9CA3AF"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>🎓 Section</Text>

              <RadioButton.Group
                value={sect}
                onValueChange={(value) => setSect(value)}
              >
                <View style={styles.radioContainer}>
                  <TouchableOpacity
                    style={[
                      styles.radioCard,
                      sect === 'CED' && styles.radioCardSelected,
                    ]}
                    onPress={() => setSect('CED')}
                    activeOpacity={0.8}
                  >
                    <RadioButton
                      value="CED"
                      color="#4F7C6A"
                    />

                    <View style={styles.radioTextContainer}>
                      <Text style={styles.radioTitle}>
                        CED
                      </Text>
                    </View>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={[
                      styles.radioCard,
                      sect === 'TCT' && styles.radioCardSelected,
                    ]}
                    onPress={() => setSect('TCT')}
                    activeOpacity={0.8}
                  >
                    <RadioButton
                      value="TCT"
                      color="#4F7C6A"
                    />

                    <View style={styles.radioTextContainer}>
                      <Text style={styles.radioTitle}>
                        TCT
                      </Text>

                    </View>
                  </TouchableOpacity>
                </View>
              </RadioButton.Group>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>☎️ Telephone</Text>

              <TextInput
                style={styles.input}
                value={tel}
                onChangeText={setTel}
                placeholder="Enter phone number"
                placeholderTextColor="#9CA3AF"
                keyboardType="phone-pad"
              />
            </View>

            <View style={styles.buttonContainer}>
              <TouchableOpacity
                onPress={() => router.back()}
                style={styles.cancelButton}
                activeOpacity={0.8}
              >
                <Text style={styles.cancelButtonText}>
                  Cancel
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={addPhone}
                style={styles.addButton}
                activeOpacity={0.8}
              >
                <Text style={styles.addButtonText}>
                  + Add Phone
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          <Text style={styles.footer}>
            Phone Directory Application
          </Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#EEF5F1',
  },

  keyboardView: {
    flex: 1,
  },

  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 22,
    paddingVertical: 30,
  },

  header: {
    alignItems: 'center',
    marginBottom: 25,
  },

  iconCircle: {
    width: 75,
    height: 75,
    borderRadius: 40,
    backgroundColor: '#D7E8DF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },

  headerIcon: {
    fontSize: 35,
  },

  title: {
    fontSize: 30,
    fontWeight: '800',
    color: '#315C4C',
  },

  subtitle: {
    marginTop: 6,
    fontSize: 14,
    color: '#7A8A83',
  },

  card: {
    width: '100%',
    maxWidth: 500,
    alignSelf: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 5,
  },

  inputGroup: {
    marginBottom: 22,
  },

  label: {
    fontSize: 15,
    fontWeight: '700',
    color: '#374151',
    marginBottom: 9,
  },

  input: {
    width: '100%',
    height: 52,
    backgroundColor: '#F8FAF9',
    borderWidth: 1,
    borderColor: '#D7E2DC',
    borderRadius: 12,
    paddingHorizontal: 15,
    fontSize: 16,
    color: '#26352F',
  },

  radioContainer: {
    flexDirection: 'row',
    gap: 10,
    width: '100%',
  },

  radioCard: {
    flex: 1,
    minHeight: 72,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAF9',
    borderWidth: 1,
    borderColor: '#E0E7E3',
    borderRadius: 13,
    paddingHorizontal: 6,
    paddingVertical: 6,
  },

  radioCardSelected: {
    backgroundColor: '#E8F3ED',
    borderColor: '#6A9C89',
    borderWidth: 1.5,
  },

  radioTextContainer: {
    flex: 1,
  },

  radioTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#374151',
  },

  radioSubtitle: {
    marginTop: 2,
    fontSize: 11,
    color: '#84918B',
  },

  buttonContainer: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 5,
  },

  cancelButton: {
    flex: 1,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F1F3F2',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#D7DEDB',
  },

  cancelButtonText: {
    color: '#65736D',
    fontSize: 15,
    fontWeight: '700',
  },

  addButton: {
    flex: 1.4,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#5F8F7C',
    borderRadius: 12,
    shadowColor: '#315C4C',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 3,
  },

  addButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
  },

  footer: {
    textAlign: 'center',
    marginTop: 22,
    fontSize: 12,
    color: '#98A49F',
  },
});