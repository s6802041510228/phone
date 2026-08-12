import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import {
    Alert,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { RadioButton } from 'react-native-paper';
import api from '../utils/crud-api';

const EditPhone = () => {
  const { id, name, sect, tel } = useLocalSearchParams();
  const router = useRouter();

  const [newName, setNewName] = useState(String(name || ''));
  const [newSect, setNewSect] = useState(String(sect || ''));
  const [newTel, setNewTel] = useState(String(tel || ''));

  const updatePhone = async () => {
    // ตรวจสอบข้อมูลใหม่
    if (
      newName.trim() === '' ||
      newSect.trim() === '' ||
      newTel.trim() === ''
    ) {
      Alert.alert(
        'Incomplete Information',
        'Please enter all phone information.'
      );
      return;
    }

    try {
      await api.put('phones/' + id, {
        name: newName,
        sect: newSect,
        tel: newTel,
      });

      Alert.alert('Success', 'Phone information updated successfully.');

      router.navigate('/');
    } catch (err) {
      console.log(err);

      Alert.alert(
        'Error',
        'Unable to update phone information.'
      );
    }
  };

  return (
    <View style={styles.container}>

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.icon}>✏️</Text>

        <Text style={styles.title}>
          Update Information
        </Text>

        <Text style={styles.subtitle}>
          Edit the contact information below
        </Text>
      </View>

      {/* Form Card */}
      <View style={styles.card}>

        {/* Name */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>
            👤 Name
          </Text>

          <TextInput
            style={styles.input}
            value={newName}
            onChangeText={setNewName}
            placeholder="Enter your name"
            placeholderTextColor="#9CA3AF"
          />
        </View>

        {/* Section */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>
            🎓 Section
          </Text>

          <RadioButton.Group
            value={newSect}
            onValueChange={(value) => setNewSect(value)}
          >
            <View style={styles.radioContainer}>

              {/* CED */}
              <TouchableOpacity
                style={[
                  styles.radioBox,
                  newSect === 'CED' && styles.radioSelected,
                ]}
                onPress={() => setNewSect('CED')}
                activeOpacity={0.8}
              >
                <RadioButton
                  value="CED"
                  color="#4F8A70"
                />

                <Text style={styles.radioText}>
                  CED
                </Text>
              </TouchableOpacity>

              {/* TCT */}
              <TouchableOpacity
                style={[
                  styles.radioBox,
                  newSect === 'TCT' && styles.radioSelected,
                ]}
                onPress={() => setNewSect('TCT')}
                activeOpacity={0.8}
              >
                <RadioButton
                  value="TCT"
                  color="#4F8A70"
                />

                <Text style={styles.radioText}>
                  TCT
                </Text>
              </TouchableOpacity>

            </View>
          </RadioButton.Group>
        </View>

        {/* Telephone */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>
            ☎️ Telephone
          </Text>

          <TextInput
            style={styles.input}
            value={newTel}
            onChangeText={setNewTel}
            placeholder="Enter phone number"
            placeholderTextColor="#9CA3AF"
            keyboardType="phone-pad"
          />
        </View>

        {/* Buttons */}
        <View style={styles.buttonContainer}>

          {/* Cancel */}
          <TouchableOpacity
            onPress={() => router.back()}
            style={styles.cancelButton}
            activeOpacity={0.8}
          >
            <Text style={styles.cancelText}>
              Cancel
            </Text>
          </TouchableOpacity>

          {/* Update */}
          <TouchableOpacity
            onPress={updatePhone}
            style={styles.updateButton}
            activeOpacity={0.8}
          >
            <Text style={styles.updateButtonText}>
              ✓ Update Info
            </Text>
          </TouchableOpacity>

        </View>

      </View>

    </View>
  );
};

export default EditPhone;

const styles = StyleSheet.create({

  /* Background */
  container: {
    flex: 1,
    backgroundColor: '#EEF5F1',
    paddingHorizontal: 22,
    paddingTop: 55,
  },

  /* Header */
  header: {
    alignItems: 'center',
    marginBottom: 25,
  },

  icon: {
    fontSize: 45,
    marginBottom: 8,
  },

  title: {
    fontSize: 30,
    fontWeight: '800',
    color: '#365E4D',
    textAlign: 'center',
  },

  subtitle: {
    fontSize: 14,
    color: '#7B8E86',
    marginTop: 6,
    textAlign: 'center',
  },

  /* Card */
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 22,

    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 5,
  },

  /* Input Group */
  inputGroup: {
    marginBottom: 22,
  },

  label: {
    fontSize: 15,
    fontWeight: '700',
    color: '#3F5149',
    marginBottom: 9,
  },

  /* Input */
  input: {
    height: 50,
    backgroundColor: '#F7FAF8',

    borderWidth: 1,
    borderColor: '#DDE8E2',

    borderRadius: 12,

    paddingHorizontal: 15,

    fontSize: 15,
    color: '#333333',
  },

  /* Radio Button */
  radioContainer: {
    flexDirection: 'row',
    gap: 12,
  },

  radioBox: {
    flex: 1,
    height: 52,

    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',

    backgroundColor: '#F7FAF8',

    borderWidth: 1,
    borderColor: '#DDE8E2',

    borderRadius: 12,
  },

  radioSelected: {
    backgroundColor: '#E5F2EB',
    borderColor: '#4F8A70',
    borderWidth: 1.5,
  },

  radioText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#46564F',
    marginRight: 10,
  },

  /* Button Container */
  buttonContainer: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 5,
  },

  /* Cancel */
  cancelButton: {
    flex: 1,
    height: 50,

    justifyContent: 'center',
    alignItems: 'center',

    backgroundColor: '#F2F3F2',
    borderRadius: 12,
  },

  cancelText: {
    color: '#65736D',
    fontSize: 15,
    fontWeight: '700',
  },

  /* Update Button */
  updateButton: {
    flex: 1.5,
    height: 50,

    justifyContent: 'center',
    alignItems: 'center',

    backgroundColor: '#E59A55',
    borderRadius: 12,

    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.12,
    shadowRadius: 6,
    elevation: 3,
  },

  updateButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
  },
});