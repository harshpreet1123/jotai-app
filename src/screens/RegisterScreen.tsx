import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Alert,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";
import { Formik } from "formik";
import { StackNavigationProp } from "@react-navigation/stack";
import { AuthStackParamList } from "../navigation/types";
import { colors } from "../constants/colors";
import FormikInput from "../components/FormikInput";
import PrimaryButton from "../components/PrimaryButton";
import { RegisterFormValues, registerSchema } from "../utils/yup";
import { useRegisterMutation } from "../services/api/authApi";
import { showMessage } from "react-native-flash-message";
import { ErrorResponse } from "../types/types";

type RegisterScreenNavigationProp = StackNavigationProp<
  AuthStackParamList,
  "Register"
>;
type Props = {
  navigation: RegisterScreenNavigationProp;
};

const RegisterScreen: React.FC<Props> = ({ navigation }) => {
  const [register, { isLoading }] = useRegisterMutation();

  const initialValues: RegisterFormValues = {
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  };

  const handleRegister = async (values: RegisterFormValues) => {
    try {
      const response = await register({
        email: values.email,
        password: values.password,
        name: values.name,
      }).unwrap();
      if (response.success) {
        navigation.replace("VerifyEmail", { email: values.email });
      } else {
        showMessage({
          message: response.message,
          type: "warning",
        });
      }
    } catch (error) {
      const err = error as ErrorResponse;
      showMessage({
        message: err?.data?.message ?? "Something went wrong",
        type: "danger",
      });
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView showsVerticalScrollIndicator={false}>
          {/* Header Section */}
          <View style={styles.header}>
            <View style={styles.logoContainer}>
              <Text style={styles.logoText}>JotAI</Text>
            </View>

            <Text style={styles.title}>Create Account</Text>
          </View>

          {/* Form Section */}
          <Formik
            initialValues={initialValues}
            validationSchema={registerSchema}
            onSubmit={handleRegister}
            validateOnMount={false}
            validateOnChange={true}
            validateOnBlur={true}
          >
            {({ handleSubmit, isValid, dirty, values, errors, touched }) => (
              <View style={styles.form}>
                {/* Name Fields */}
                <View style={styles.nameInput}>
                  <FormikInput
                    name="name"
                    label="Full Name"
                    placeholder="Enter your name"
                    autoCapitalize="words"
                    autoCorrect={false}
                    autoComplete="name-given"
                    textContentType="name"
                  />
                </View>

                <FormikInput
                  name="email"
                  label="Email Address"
                  placeholder="Enter your email address"
                  autoCapitalize="none"
                  autoCorrect={false}
                  keyboardType="email-address"
                  autoComplete="email"
                  textContentType="emailAddress"
                />

                <FormikInput
                  name="password"
                  label="Password"
                  placeholder="Create a strong password"
                  secureTextEntry
                  autoCapitalize="none"
                  autoComplete="password-new"
                  textContentType="newPassword"
                />

                <FormikInput
                  name="confirmPassword"
                  label="Confirm Password"
                  placeholder="Confirm your password"
                  secureTextEntry
                  autoCapitalize="none"
                  autoComplete="password-new"
                  textContentType="newPassword"
                />

                <View style={styles.buttonContainer}>
                  <PrimaryButton
                    title={isLoading ? "Creating Account..." : "Create Account"}
                    onPress={handleSubmit}
                    disabled={isLoading || !isValid || !dirty}
                    fullWidth
                  />

                  <PrimaryButton
                    title="Already have an account? Sign In"
                    onPress={() => navigation.pop()}
                    variant="outline"
                    fullWidth
                    style={styles.secondaryButton}
                  />
                </View>
              </View>
            )}
          </Formik>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  container: {
    flex: 1,
    paddingHorizontal: 24,
  },
  header: {
    alignItems: "center",
    padding: 40,
  },
  logoContainer: {
    marginBottom: 24,
  },
  logoText: {
    fontSize: 32,
    fontWeight: "bold",
    color: colors.primary,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    color: colors.textPrimary,
    marginBottom: 8,
    textAlign: "center",
  },
  form: {
    flex: 1,
    paddingBottom: 40,
  },
  nameInput: {
    flex: 1,
  },
  buttonContainer: {
    marginTop: 8,
    gap: 12,
  },
  secondaryButton: {
    marginTop: 0,
  },
});

export default RegisterScreen;
