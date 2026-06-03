import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { useAuthStore } from '../store/authStore';
import { ButtonPrimary, Header, InputField } from '../components';
import { colors, spacing, typography } from '../theme';
import { TouchableOpacity } from 'react-native';

export const EditProfileScreen = () => {
  const navigation = useNavigation();
  const { fullName, email, dob, setField } = useAuthStore();
  
  const [name, setName] = useState(fullName || '');
  const [mail, setMail] = useState(email || '');
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [date, setDate] = useState<Date | undefined>(dob ? new Date(dob) : undefined);

  const handleDateChange = (event: any, selectedDate?: Date) => {
    setShowDatePicker(false);
    if (selectedDate) setDate(selectedDate);
  };

  const handleSave = () => {
    const updates: any = { fullName: name, email: mail };
    if (date) updates.dob = date.toISOString();
    setField(updates);
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <Header title="Edit Profile" showBack={true} />
      <KeyboardAwareScrollView 
        style={styles.container}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        enableOnAndroid={true}
      >
        <View style={styles.header}>
          <Text style={styles.title}>Personal Information</Text>
          <Text style={styles.subtitle}>Update your full name and email address.</Text>
        </View>

        <View style={styles.form}>
          <InputField
            label="Full Name"
            placeholder="Enter full name"
            value={name}
            onChangeText={setName}
          />
          <InputField
            label="Email Address"
            placeholder="Enter email"
            keyboardType="email-address"
            value={mail}
            onChangeText={setMail}
          />
          <TouchableOpacity onPress={() => setShowDatePicker(true)} activeOpacity={0.8}>
            <View pointerEvents="none">
              <InputField
                label="Date of Birth"
                placeholder="DD/MM/YYYY"
                value={date ? `${String(date.getDate()).padStart(2, '0')}/${String(date.getMonth() + 1).padStart(2, '0')}/${date.getFullYear()}` : ''}
                editable={false}
                onChangeText={() => {}}
              />
            </View>
          </TouchableOpacity>
          {showDatePicker && (
            <DateTimePicker
              value={date || new Date()}
              mode="date"
              display="default"
              onChange={handleDateChange}
              maximumDate={new Date()}
            />
          )}
        </View>

        <ButtonPrimary 
          title="Save Changes" 
          onPress={handleSave} 
          disabled={!name || !mail}
          style={styles.button}
        />
      </KeyboardAwareScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  container: { flex: 1, backgroundColor: colors.background },
  scrollContent: { flexGrow: 1, padding: spacing.xl },
  header: { marginBottom: spacing.xl, marginTop: spacing.md },
  title: { color: colors.text.primary, fontSize: typography.fontSize.xl, fontFamily: typography.fontFamily.bold, marginBottom: spacing.sm },
  subtitle: { color: colors.text.secondary, fontSize: typography.fontSize.md, fontFamily: typography.fontFamily.regular },
  form: { marginBottom: spacing.xxl },
  button: { marginTop: 'auto' },
});
