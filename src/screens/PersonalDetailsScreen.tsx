import React, { useState } from 'react';
import { View, Text, StyleSheet, Platform, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import DateTimePicker from '@react-native-community/datetimepicker';
import { Ionicons } from '@expo/vector-icons';
import { AuthStackParamList } from '../types/navigation';
import { useAuthStore } from '../store/authStore';
import { ButtonPrimary, InputField, Header } from '../components';
import { colors, radius, spacing, typography } from '../theme';

type PersonalDetailsNavProp = NativeStackNavigationProp<AuthStackParamList, 'PersonalDetails'>;

const GENDER_OPTIONS = ['Male', 'Female', 'Other'];

export const PersonalDetailsScreen = () => {
  const navigation = useNavigation<PersonalDetailsNavProp>();
  const { setRegistrationStep, setField, fullName: savedName, dob: savedDob, gender: savedGender, email: savedEmail } = useAuthStore();
  
  const [fullName, setFullName] = useState(savedName || '');
  const [email, setEmail] = useState(savedEmail || '');
  
  // DOB State
  const [date, setDate] = useState<Date | null>(savedDob ? new Date(savedDob) : null);
  const [showDatePicker, setShowDatePicker] = useState(false);
  
  // Gender State
  const [gender, setGender] = useState(savedGender || '');
  const [showGenderDropdown, setShowGenderDropdown] = useState(false);

  const eighteenYearsAgo = new Date();
  eighteenYearsAgo.setFullYear(eighteenYearsAgo.getFullYear() - 18);

  const calculateAge = (selectedDate: Date) => {
    const diff = Date.now() - selectedDate.getTime();
    return Math.floor(diff / (1000 * 60 * 60 * 24 * 365.25));
  };

  const isEmailValid = (e: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
  };

  const isValid = () => {
    if (!fullName.trim() || !gender || !date || !email.trim()) return false;
    if (calculateAge(date) < 18) return false;
    if (!isEmailValid(email)) return false;
    return true;
  };

  const handleDateChange = (event: any, selectedDate?: Date) => {
    setShowDatePicker(Platform.OS === 'ios');
    if (selectedDate) {
      setDate(selectedDate);
    }
  };

  const handleContinue = () => {
    if (!isValid() || !date) return;
    
    setField({ 
      fullName: fullName.trim(), 
      dob: date.toISOString(), 
      gender, 
      email: email.trim() 
    });
    setRegistrationStep(4);
    navigation.navigate('CitySelection');
  };

  const selectGender = (option: string) => {
    setGender(option);
    setShowGenderDropdown(false);
  };

  const formattedDate = date ? `${date.getDate().toString().padStart(2, '0')}/${(date.getMonth() + 1).toString().padStart(2, '0')}/${date.getFullYear()}` : '';

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <Header title="Personal Details" showBack={true} />
      <KeyboardAwareScrollView 
        style={styles.container}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        enableOnAndroid={true}
      >
        <View style={styles.header}>
          <Text style={styles.title}>About You</Text>
          <Text style={styles.subtitle}>Enter your personal information</Text>
        </View>

        <View style={styles.form}>
          <InputField
            label="Full Name"
            placeholder="Enter your legal name"
            value={fullName}
            onChangeText={setFullName}
          />

          <View style={styles.fieldContainer}>
            <Text style={styles.label}>Date of Birth</Text>
            <TouchableOpacity 
              style={styles.dropdownButton}
              onPress={() => setShowDatePicker(true)}
            >
              <Text style={[styles.dropdownText, !formattedDate && { color: 'rgba(255, 255, 255, 0.5)' }]}>
                {formattedDate || 'DD/MM/YYYY'}
              </Text>
              <Ionicons name="calendar-outline" size={20} color={colors.text.secondary} />
            </TouchableOpacity>
            {date && calculateAge(date) < 18 && (
              <Text style={styles.errorText}>You must be at least 18 years old.</Text>
            )}
          </View>

          {showDatePicker && (
            <DateTimePicker
              value={date || eighteenYearsAgo}
              mode="date"
              display="default"
              maximumDate={new Date()} // Prevent future dates
              onChange={handleDateChange}
            />
          )}

          <View style={styles.fieldContainer}>
            <Text style={styles.label}>Gender</Text>
            <TouchableOpacity 
              style={styles.dropdownButton}
              onPress={() => setShowGenderDropdown(!showGenderDropdown)}
            >
              <Text style={[styles.dropdownText, !gender && { color: 'rgba(255, 255, 255, 0.5)' }]}>
                {gender || 'Select Gender'}
              </Text>
              <Ionicons name={showGenderDropdown ? "chevron-up" : "chevron-down"} size={20} color={colors.text.secondary} />
            </TouchableOpacity>

            {showGenderDropdown && (
              <View style={styles.dropdownList}>
                {GENDER_OPTIONS.map((option) => (
                  <TouchableOpacity key={option} style={styles.dropdownItem} onPress={() => selectGender(option)}>
                    <Text style={styles.dropdownItemText}>{option}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>

          <InputField
            label="Email Address"
            placeholder="name@example.com"
            keyboardType="email-address"
            autoCapitalize="none"
            value={email}
            onChangeText={setEmail}
            error={email.length > 0 && !isEmailValid(email) ? "Invalid email format" : undefined}
          />

          <ButtonPrimary 
            title="Continue" 
            onPress={handleContinue} 
            disabled={!isValid()}
            style={styles.button} 
          />
        </View>
      </KeyboardAwareScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  container: { flex: 1, backgroundColor: colors.background },
  scrollContent: { flexGrow: 1, padding: spacing.xl },
  header: { marginBottom: spacing.xl, marginTop: spacing.md },
  title: { color: colors.text.primary, fontSize: typography.fontSize.xxl, fontFamily: typography.fontFamily.bold, marginBottom: spacing.sm },
  subtitle: { color: colors.text.secondary, fontSize: typography.fontSize.md, fontFamily: typography.fontFamily.regular },
  form: { marginTop: spacing.md },
  fieldContainer: { marginBottom: spacing.md },
  label: { color: colors.text.primary, fontSize: typography.fontSize.sm, fontFamily: typography.fontFamily.medium, marginBottom: spacing.xs },
  dropdownButton: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border, borderRadius: radius.input, paddingHorizontal: spacing.md, paddingVertical: spacing.sm },
  dropdownText: { color: '#FFFFFF', fontSize: typography.fontSize.md, fontFamily: typography.fontFamily.regular },
  dropdownList: { backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border, borderRadius: radius.md, marginTop: spacing.xs, overflow: 'hidden' },
  dropdownItem: { padding: spacing.md, borderBottomWidth: 1, borderBottomColor: colors.border },
  dropdownItemText: { color: colors.text.primary, fontSize: typography.fontSize.md, fontFamily: typography.fontFamily.medium },
  errorText: { color: colors.status.error, fontSize: typography.fontSize.xs, fontFamily: typography.fontFamily.regular, marginTop: spacing.xxs },
  button: { marginTop: spacing.xl },
});
