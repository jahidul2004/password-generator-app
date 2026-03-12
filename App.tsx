import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  TextInput,
  Modal,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard,
  StatusBar,
} from 'react-native';
import { Formik, FormikErrors } from 'formik';
import BouncyCheckbox from 'react-native-bouncy-checkbox';
import { SafeAreaView } from 'react-native-safe-area-context';

// TypeScript Interface for Formik Values
interface FormValues {
  length: string;
  lower: boolean;
  upper: boolean;
  numbers: boolean;
  symbols: boolean;
}

export default function App() {
  const [modalVisible, setModalVisible] = useState<boolean>(false);
  const [generatedPassword, setGeneratedPassword] = useState<string>('');

  // Password generation Logic
  const generatePasswordString = (
    length: number,
    lower: boolean,
    upper: boolean,
    num: boolean,
    sym: boolean,
  ): string => {
    let charset = '';
    let newPassword = '';

    if (upper) charset += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    if (lower) charset += 'abcdefghijklmnopqrstuvwxyz';
    if (num) charset += '0123456789';
    if (sym) charset += '!@#$%^&*()_+~`|}{[]:;?><,./-=';

    if (charset === '') return '';

    for (let i = 0; i < length; i++) {
      const randomIndex = Math.floor(Math.random() * charset.length);
      newPassword += charset[randomIndex];
    }

    return newPassword;
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F2F2F7" />

      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.innerContainer}
        >
          <View style={styles.headerContainer}>
            <Text style={styles.headerTitle}>Password Generator</Text>
            <Text style={styles.headerSubtitle}>
              Create secure passwords instantly
            </Text>
          </View>

          <Formik
            initialValues={{
              length: '8',
              lower: true,
              upper: false,
              numbers: false,
              symbols: false,
            }}
            validate={(values: FormValues) => {
              const errors: FormikErrors<FormValues> = {};
              const passLength = parseInt(values.length, 10);

              if (isNaN(passLength) || passLength < 4 || passLength > 32) {
                errors.length = 'Length must be between 4 and 32 characters.';
              }
              if (
                !values.lower &&
                !values.upper &&
                !values.numbers &&
                !values.symbols
              ) {
                // @ts-ignore: Custom error property
                errors.options = 'Please select at least one character type.';
              }
              return errors;
            }}
            onSubmit={(values: FormValues) => {
              const password = generatePasswordString(
                parseInt(values.length, 10),
                values.lower,
                values.upper,
                values.numbers,
                values.symbols,
              );
              setGeneratedPassword(password);
              setModalVisible(true);
            }}
          >
            {({
              values,
              errors,
              touched,
              handleChange,
              handleSubmit,
              setFieldValue,
            }) => (
              <View style={styles.card}>
                {/* Length Input */}
                <View style={styles.inputGroup}>
                  <Text style={styles.label}>Password Length</Text>
                  <TextInput
                    style={styles.textInput}
                    keyboardType="numeric"
                    value={values.length}
                    onChangeText={handleChange('length')}
                    maxLength={2}
                  />
                </View>
                {errors.length && touched.length && (
                  <Text style={styles.errorText}>{errors.length}</Text>
                )}

                <View style={styles.divider} />

                {/* Checkbox Options */}
                <View style={styles.checkboxContainer}>
                  <BouncyCheckbox
                    size={22}
                    fillColor="#007AFF"
                    unfillColor="#940909"
                    text="Include Lowercase Letters"
                    iconStyle={styles.checkboxIcon}
                    textStyle={styles.checkboxText}
                    innerIconStyle={styles.checkboxInnerIcon}
                    isChecked={values.lower}
                    onPress={(isChecked: boolean) =>
                      setFieldValue('lower', isChecked)
                    }
                    style={styles.checkboxRow}
                  />
                  <BouncyCheckbox
                    size={22}
                    fillColor="#007AFF"
                    unfillColor="#FFFFFF"
                    text="Include Uppercase Letters"
                    iconStyle={styles.checkboxIcon}
                    textStyle={styles.checkboxText}
                    innerIconStyle={styles.checkboxInnerIcon}
                    isChecked={values.upper}
                    onPress={(isChecked: boolean) =>
                      setFieldValue('upper', isChecked)
                    }
                    style={styles.checkboxRow}
                  />
                  <BouncyCheckbox
                    size={22}
                    fillColor="#007AFF"
                    unfillColor="#FFFFFF"
                    text="Include Numbers"
                    iconStyle={styles.checkboxIcon}
                    textStyle={styles.checkboxText}
                    innerIconStyle={styles.checkboxInnerIcon}
                    isChecked={values.numbers}
                    onPress={(isChecked: boolean) =>
                      setFieldValue('numbers', isChecked)
                    }
                    style={styles.checkboxRow}
                  />
                  <BouncyCheckbox
                    size={22}
                    fillColor="#007AFF"
                    unfillColor="#FFFFFF"
                    text="Include Symbols"
                    iconStyle={styles.checkboxIcon}
                    textStyle={styles.checkboxText}
                    innerIconStyle={styles.checkboxInnerIcon}
                    isChecked={values.symbols}
                    onPress={(isChecked: boolean) =>
                      setFieldValue('symbols', isChecked)
                    }
                    style={styles.checkboxRow}
                  />
                </View>

                {/* @ts-ignore */}
                {errors.options && (
                  // @ts-ignore
                  <Text style={styles.errorText}>{errors.options}</Text>
                )}

                {/* Generate Button */}
                <TouchableOpacity
                  style={styles.generateBtn}
                  onPress={() => handleSubmit()}
                >
                  <Text style={styles.generateBtnText}>Generate Password</Text>
                </TouchableOpacity>
              </View>
            )}
          </Formik>
        </KeyboardAvoidingView>
      </TouchableWithoutFeedback>

      {/* iOS Style Modal */}
      <Modal
        animationType="fade"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Your New Password</Text>

            <View style={styles.passwordContainer}>
              {/* selectable={true} এর কারণে এখানে লং-প্রেস করে কপি করা যাবে */}
              <Text style={styles.generatedPasswordText} selectable={true}>
                {generatedPassword}
              </Text>
            </View>

            <Text style={styles.hintText}>Long press the password to copy</Text>

            {/* Close Modal Button */}
            <TouchableOpacity
              style={styles.closeBtn}
              onPress={() => setModalVisible(false)}
            >
              <Text style={styles.closeBtnText}>Done</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F2F7',
  },
  innerContainer: {
    flex: 1,
    paddingHorizontal: 20,
    justifyContent: 'center',
  },
  headerContainer: {
    marginBottom: 30,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#000',
    letterSpacing: 0.5,
  },
  headerSubtitle: {
    fontSize: 15,
    color: '#8E8E93',
    marginTop: 5,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 4,
  },
  inputGroup: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  label: {
    fontSize: 16,
    fontWeight: '500',
    color: '#000',
  },
  textInput: {
    backgroundColor: '#F2F2F7',
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 16,
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
    minWidth: 60,
    textAlign: 'center',
  },
  divider: {
    height: 1,
    backgroundColor: '#E5E5EA',
    marginVertical: 15,
  },
  checkboxContainer: {
    marginBottom: 20,
  },
  checkboxRow: {
    marginVertical: 8,
  },
  checkboxText: {
    textDecorationLine: 'none',
    fontSize: 15,
    color: '#000',
    fontWeight: '400',
  },
  checkboxIcon: {
    borderColor: '#007AFF',
    borderRadius: 6,
  },
  checkboxInnerIcon: {
    borderWidth: 2,
    borderRadius: 6,
  },
  errorText: {
    color: '#FF3B30',
    fontSize: 12,
    marginTop: -5,
    marginBottom: 10,
  },
  generateBtn: {
    backgroundColor: '#007AFF',
    borderRadius: 12,
    paddingVertical: 15,
    alignItems: 'center',
    marginTop: 10,
  },
  generateBtnText: {
    color: '#FFF',
    fontSize: 17,
    fontWeight: '600',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    width: '85%',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    paddingTop: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 8,
  },
  modalTitle: {
    fontSize: 17,
    fontWeight: '600',
    color: '#000',
    marginBottom: 15,
  },
  passwordContainer: {
    backgroundColor: '#F2F2F7',
    padding: 15,
    borderRadius: 10,
    width: '85%',
    alignItems: 'center',
    marginBottom: 10,
  },
  generatedPasswordText: {
    fontSize: 22,
    fontWeight: '700',
    color: '#000',
    letterSpacing: 2,
    textAlign: 'center',
  },
  hintText: {
    fontSize: 13,
    color: '#8E8E93',
    marginBottom: 20,
  },
  closeBtn: {
    borderTopWidth: 1,
    borderTopColor: '#E5E5EA',
    width: '100%',
    paddingVertical: 15,
    alignItems: 'center',
  },
  closeBtnText: {
    fontSize: 17,
    fontWeight: '600',
    color: '#007AFF',
  },
});
