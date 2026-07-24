import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
  ActivityIndicator,
} from 'react-native';

import { registerUser } from '../services/api';

export default function RegisterScreen({ navigation }) {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [dob, setDob] = useState('');
  const [userTypeId, setUserTypeId] = useState(1);
  const [loading, setLoading] = useState(false);

  const userTypes = [
    { id: 1, label: 'Student' },
    { id: 2, label: 'Elderly' },
    { id: 3, label: 'Depression Patient' },
  ];

  const handleRegister = async () => {
    if (!firstName || !lastName || !email || !password || !dob) {
      Alert.alert('Error', 'Please fill all required fields.');
      return;
    }

    setLoading(true);

    try {
      // DEBUG LOG
      console.log('========== REGISTER REQUEST ==========');
      console.log({
        first_name: firstName,
        last_name: lastName,
        email,
        phone_number: phone,
        password,
        date_of_birth: dob,
        user_type_id: userTypeId,
      });

      const response = await registerUser({
        first_name: firstName,
        last_name: lastName,
        email,
        phone_number: phone,
        password,
        date_of_birth: dob,
        user_type_id: userTypeId,
      });

      console.log('========== REGISTER SUCCESS ==========');
      console.log(response.data);

      Alert.alert(
        'Registered!',
        'Your account has been created. Please log in.',
        [
          {
            text: 'OK',
            onPress: () => navigation.navigate('Login'),
          },
        ]
      );
    } catch (error) {
      console.log('========== REGISTER ERROR ==========');
      console.error(error);

      if (error.response) {
        console.log('Status:', error.response.status);
        console.log('Response:', error.response.data);
      } else if (error.request) {
        console.log('No response received from backend.');
      } else {
        console.log('Error:', error.message);
      }

      Alert.alert(
        'Registration Failed',
        error.response?.data?.error ||
          error.message ||
          'Unable to register. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Create Account</Text>

      <TextInput
        style={styles.input}
        placeholder="First Name *"
        value={firstName}
        onChangeText={setFirstName}
      />

      <TextInput
        style={styles.input}
        placeholder="Last Name *"
        value={lastName}
        onChangeText={setLastName}
      />

      <TextInput
        style={styles.input}
        placeholder="Email *"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <TextInput
        style={styles.input}
        placeholder="Phone Number"
        value={phone}
        onChangeText={setPhone}
        keyboardType="phone-pad"
      />

      <TextInput
        style={styles.input}
        placeholder="Date of Birth (YYYY-MM-DD) *"
        value={dob}
        onChangeText={setDob}
      />

      <TextInput
        style={styles.input}
        placeholder="Password *"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <Text style={styles.label}>I am a:</Text>

      <View style={styles.row}>
        {userTypes.map((type) => (
          <TouchableOpacity
            key={type.id}
            style={[
              styles.typeBtn,
              userTypeId === type.id && styles.typeBtnSelected,
            ]}
            onPress={() => setUserTypeId(type.id)}
          >
            <Text
              style={
                userTypeId === type.id
                  ? styles.typeTextSelected
                  : styles.typeText
              }
            >
              {type.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={handleRegister}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.buttonText}>Register</Text>
        )}
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate('Login')}>
        <Text style={styles.link}>
          Already have an account? Login
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 24,
    paddingTop: 60,
    backgroundColor: '#fff',
    flexGrow: 1,
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#007B8A',
    marginBottom: 24,
    textAlign: 'center',
  },

  label: {
    fontSize: 15,
    fontWeight: '600',
    marginTop: 8,
    marginBottom: 10,
  },

  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    padding: 14,
    fontSize: 16,
    marginBottom: 14,
  },

  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 20,
  },

  typeBtn: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#ccc',
    marginRight: 8,
    marginBottom: 8,
  },

  typeBtnSelected: {
    backgroundColor: '#007B8A',
    borderColor: '#007B8A',
  },

  typeText: {
    color: '#333',
    fontSize: 14,
  },

  typeTextSelected: {
    color: '#fff',
    fontSize: 14,
  },

  button: {
    backgroundColor: '#007B8A',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 16,
  },

  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },

  link: {
    color: '#007B8A',
    textAlign: 'center',
    fontSize: 14,
  },
});