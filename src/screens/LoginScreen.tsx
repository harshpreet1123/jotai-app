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
  ScrollView,
} from "react-native";
import { Formik } from "formik";
import { signIn } from "../store/slices/authSlice";
import { StackNavigationProp } from "@react-navigation/stack";
import { AuthStackParamList } from "../navigation/types";
import { colors } from "../constants/colors";
import FormikInput from "../components/FormikInput";
import PrimaryButton from "../components/PrimaryButton";
import { LoginFormValues, loginSchema } from "../utils/yup";
import { useAppDispatch } from "../store";
import {
  useLoginMutation,
  useResendVerificationEmailMutation,
} from "../services/api/authApi";
import { showMessage } from "react-native-flash-message";
import { ErrorResponse } from "../types/types";

type LoginScreenNavigationProp = StackNavigationProp<
  AuthStackParamList,
  "Login"
>;
type Props = {
  navigation: LoginScreenNavigationProp;
};

const LoginScreen: React.FC<Props> = ({ navigation }) => {
  const dispatch = useAppDispatch();
  const [login, { isLoading }] = useLoginMutation();
  const [resendVerificationEmail, { isLoading: isResending }] =
    useResendVerificationEmailMutation();

  const initialValues: LoginFormValues = {
    email: "",
    password: "",
  };

  const handleLogin = async (values: LoginFormValues) => {
    try {
      const response = await login({
        email: values.email,
        password: values.password,
      }).unwrap();

      if (response.success) {
        await dispatch(signIn(response.data.accessToken));
        showMessage({ message: "Login Successful", type: "success" });
      } else {
        showMessage({ message: response.message, type: "warning" });
      }
    } catch (error) {
      const err = error as ErrorResponse;
      console.error(err);

      const errorMessage = err?.data?.message ?? "Something went wrong";
      showMessage({ message: errorMessage, type: "danger" });

      if (err.status === 401) {
        Alert.alert("Email not verified", errorMessage, [
          { text: "Cancel" },
          {
            text: "Verify",
            onPress: () => handleResendVerification(values.email),
          },
        ]);
      }
    }
  };

  const handleResendVerification = async (email: string) => {
    try {
      const response = await resendVerificationEmail({ email }).unwrap();
      if (response.success) {
        navigation.navigate("VerifyEmail", { email });
      } else {
        showMessage({ message: response.message, type: "warning" });
      }
    } catch (error) {
      const err = error as ErrorResponse;
      console.error(err);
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
          keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 20}
        >
          <ScrollView
            contentContainerStyle={styles.scrollContainer}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
            bounces={false}
          >
            {/* Header Section */}
            <View style={styles.header}>
              <View style={styles.logoContainer}>
                <Text style={styles.logoText}>JotAI</Text>
              </View>

              <Text style={styles.title}>Welcome Back</Text>
              <Text style={styles.subtitle}>
                Sign in to access your dashboard
              </Text>
            </View>

            {/* Form Section */}
            <Formik
              initialValues={initialValues}
              validationSchema={loginSchema}
              onSubmit={handleLogin}
              validateOnMount={false}
              validateOnChange={true}
              validateOnBlur={true}
            >
              {({ handleSubmit, isValid, dirty, values, errors, touched }) => (
                <View style={styles.form}>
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
                    placeholder="Enter your password"
                    secureTextEntry
                    autoCapitalize="none"
                    autoComplete="password"
                    textContentType="password"
                  />

                  <View style={styles.forgotPasswordContainer}>
                    <Text
                      style={styles.forgotPasswordText}
                      onPress={() => {
                        navigation.navigate("ForgotPassword");
                      }}
                    >
                      Forgot Password?
                    </Text>
                  </View>

                  <View style={styles.buttonContainer}>
                    <PrimaryButton
                      title={isLoading ? "Signing In..." : "Sign In"}
                      onPress={handleSubmit}
                      disabled={isLoading || !isValid || !dirty}
                      fullWidth
                    />

                    <PrimaryButton
                      title="Create New Account"
                      onPress={() => navigation.navigate("Register")}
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
  },
  scrollContainer: {
    flexGrow: 1,
    paddingHorizontal: 24,
    justifyContent: "center",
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
  subtitle: {
    fontSize: 16,
    color: colors.textSecondary,
    textAlign: "center",
    lineHeight: 24,
  },
  form: {
    flex: 1,
  },
  forgotPasswordContainer: {
    alignItems: "flex-end",
    marginBottom: 24,
    marginTop: -8,
  },
  forgotPasswordText: {
    fontSize: 14,
    color: colors.primary,
    fontWeight: "500",
  },
  buttonContainer: {
    marginTop: 8,
    gap: 12,
  },
  secondaryButton: {
    marginTop: 0,
  },
});

export default LoginScreen;
