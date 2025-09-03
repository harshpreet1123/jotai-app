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
import OTPVerification from "../components/OTPVerification";
import { ForgotPasswordFormValues, forgotPasswordSchema } from "../utils/yup";
import {
  useForgotPasswordMutation,
  useVerifyOtpMutation,
} from "../services/api/authApi";
import { showMessage } from "react-native-flash-message";
import { ErrorResponse } from "../types/types";

type ForgotPasswordScreenNavigationProp = StackNavigationProp<
  AuthStackParamList,
  "ForgotPassword"
>;
type Props = {
  navigation: ForgotPasswordScreenNavigationProp;
};

const ForgotPasswordScreen: React.FC<Props> = ({ navigation }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [emailSent, setEmailSent] = useState(false);
  const [email, setEmail] = useState("");
  const [forgotPassword] = useForgotPasswordMutation();
  const [verifyOtp] = useVerifyOtpMutation();

  const initialValues: ForgotPasswordFormValues = {
    email: "",
  };

  const handleSendOtp = async (values: ForgotPasswordFormValues) => {
    setIsLoading(true);

    try {
      const response = await forgotPassword({ email: values.email }).unwrap();
      if (response.success) {
        setEmail(values.email);
        setEmailSent(true);
        showMessage({ message: "OTP sent", type: "success" });
      } else {
        showMessage({ message: response.message, type: "warning" });
      }
    } catch (error) {
      const err = error as ErrorResponse;
      showMessage({
        message: err?.data?.message ?? "Something went wrong",
        type: "danger",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerifyOtp = async (otp: string) => {
    setIsLoading(true);
    try {
      const response = await verifyOtp({
        email: email,
        otp: otp,
        type: "password_reset",
      }).unwrap();
      if (response.success) {
        navigation.navigate("ResetPassword", { email, otp });
      } else {
        showMessage({ message: response.message, type: "warning" });
      }
    } catch (error) {
      const err = error as ErrorResponse;
      showMessage({
        message: err?.data?.message ?? "Something went wrong",
        type: "danger",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendOtp = async () => {
    if (email) {
      const values: ForgotPasswordFormValues = { email: email };
      handleSendOtp(values);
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

            <Text style={styles.title}>
              {emailSent ? "Enter Verification Code" : "Reset Your Password"}
            </Text>
            {!emailSent && (
              <Text style={styles.subtitle}>
                Enter your email address to receive a verification code
              </Text>
            )}
          </View>

          {!emailSent ? (
            // Email Input Form
            <Formik
              initialValues={initialValues}
              validationSchema={forgotPasswordSchema}
              onSubmit={handleSendOtp}
              validateOnMount={false}
              validateOnChange={true}
              validateOnBlur={true}
            >
              {({ handleSubmit, isValid, dirty }) => (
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

                  <View style={styles.buttonContainer}>
                    <PrimaryButton
                      title={
                        isLoading ? "Sending..." : "Send Verification Code"
                      }
                      onPress={handleSubmit}
                      disabled={isLoading || !isValid || !dirty}
                      fullWidth
                    />

                    <PrimaryButton
                      title="Back to Login"
                      onPress={() => navigation.goBack()}
                      variant="outline"
                      fullWidth
                      style={styles.secondaryButton}
                    />
                  </View>
                </View>
              )}
            </Formik>
          ) : (
            // OTP Verification Component
            <OTPVerification
              email={email}
              onVerify={handleVerifyOtp}
              onResend={handleResendOtp}
              isLoading={isLoading}
              verifyButtonText="Verify Code"
            />
          )}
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
    paddingTop: 40,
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
  },
  form: {
    justifyContent: "center",
  },
  buttonContainer: {
    marginTop: 8,
    gap: 12,
  },
  secondaryButton: {
    marginTop: 0,
  },
});

export default ForgotPasswordScreen;
