import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Alert,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard,
} from "react-native";
import { Formik } from "formik";
import { StackNavigationProp } from "@react-navigation/stack";
import { AuthStackParamList } from "../navigation/types";
import { colors } from "../constants/colors";
import FormikInput from "../components/FormikInput";
import PrimaryButton from "../components/PrimaryButton";
import { ResetPasswordFormValues, resetPasswordSchema } from "../utils/yup";
import { CommonActions } from "@react-navigation/native";
import { useResetPasswordMutation } from "../services/api/authApi";
import { ErrorResponse } from "../types/types";
import { showMessage } from "react-native-flash-message";

type ResetPasswordScreenNavigationProp = StackNavigationProp<
  AuthStackParamList,
  "ResetPassword"
>;

type Props = {
  navigation: ResetPasswordScreenNavigationProp;
  route: {
    params: {
      email: string;
      otp: string;
    };
  };
};

const ResetPasswordScreen: React.FC<Props> = ({ navigation, route }) => {
  const { email, otp } = route.params;
  const [resetPassword, { isLoading }] = useResetPasswordMutation();

  const initialValues: ResetPasswordFormValues = {
    newPassword: "",
    confirmPassword: "",
  };

  const handleResetPassword = async (values: ResetPasswordFormValues) => {
    try {
      const response = await resetPassword({
        email: email,
        password: values.newPassword,
        otp: otp,
      }).unwrap();
      if (response.success) {
        showMessage({ message: response.message, type: "success" });

        navigation.dispatch(
          CommonActions.reset({
            index: 0,
            routes: [{ name: "Login" }],
          })
        );
      } else {
        showMessage({ message: response.message, type: "warning" });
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
      <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
        <KeyboardAvoidingView
          style={styles.container}
          behavior={Platform.OS === "ios" ? "padding" : "height"}
        >
          {/* Header Section */}
          <View style={styles.header}>
            <View style={styles.logoContainer}>
              <Text style={styles.logoText}>JotAI</Text>
            </View>

            <Text style={styles.title}>Reset Your Password</Text>
            <Text style={styles.subtitle}>
              Create a new password for your account {email}
            </Text>
          </View>

          {/* Form Section */}
          <Formik
            initialValues={initialValues}
            validationSchema={resetPasswordSchema}
            onSubmit={handleResetPassword}
            validateOnMount={false}
            validateOnChange={true}
            validateOnBlur={true}
          >
            {({ handleSubmit, isValid, dirty, values, errors, touched }) => (
              <View style={styles.form}>
                <FormikInput
                  name="newPassword"
                  label="New Password"
                  placeholder="Enter your new password"
                  secureTextEntry
                  autoCapitalize="none"
                  autoComplete="password-new"
                  textContentType="newPassword"
                />

                <FormikInput
                  name="confirmPassword"
                  label="Confirm Password"
                  placeholder="Confirm your new password"
                  secureTextEntry
                  autoCapitalize="none"
                  autoComplete="password"
                  textContentType="password"
                />

                <View style={styles.buttonContainer}>
                  <PrimaryButton
                    title={isLoading ? "Resetting..." : "Reset Password"}
                    onPress={handleSubmit}
                    disabled={isLoading || !isValid || !dirty}
                    fullWidth
                  />
                </View>
              </View>
            )}
          </Formik>
        </KeyboardAvoidingView>
      </TouchableWithoutFeedback>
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
    paddingBottom: 40,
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
  subtitle: {
    fontSize: 16,
    color: colors.textSecondary,
    textAlign: "center",
    lineHeight: 24,
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  form: {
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

export default ResetPasswordScreen;
