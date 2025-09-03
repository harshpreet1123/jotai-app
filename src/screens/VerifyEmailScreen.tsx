import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Alert,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { StackNavigationProp } from "@react-navigation/stack";
import { AuthStackParamList } from "../navigation/types";
import { colors } from "../constants/colors";
import OTPVerification from "../components/OTPVerification";
import {
  useResendVerificationEmailMutation,
  useVerifyEmailMutation,
} from "../services/api/authApi";
import { useAppDispatch } from "../store";
import { signIn } from "../store/slices/authSlice";
import { showMessage } from "react-native-flash-message";
import { ErrorResponse } from "../types/types";

type VerifyEmailScreenNavigationProp = StackNavigationProp<
  AuthStackParamList,
  "VerifyEmail"
>;

type Props = {
  navigation: VerifyEmailScreenNavigationProp;
  route: {
    params: {
      email: string;
    };
  };
};

const VerifyEmailScreen: React.FC<Props> = ({ navigation, route }) => {
  const { email } = route.params;
  const dispatch = useAppDispatch();
  const [verifyEmail, { isLoading }] = useVerifyEmailMutation();
  const [resendVerificationEmail, { isLoading: isResending }] =
    useResendVerificationEmailMutation();

  const handleVerifyOtp = async (otp: string) => {
    try {
      const response = await verifyEmail({
        email: email,
        otp: otp,
      }).unwrap();
      if (response.success) {
        await dispatch(signIn(response.data.accessToken));
      } else {
        showMessage({ message: response.message, type: "warning" });
      }
      navigation.pop();
    } catch (error) {
      const err = error as ErrorResponse;
      showMessage({
        message: err?.data?.message ?? "Something went wrong",
        type: "danger",
      });
    }
  };

  const handleResendOtp = async () => {
    try {
      const response = await resendVerificationEmail({ email }).unwrap();
      if (response.success) {
        showMessage({ message: `OTP sent to ${email}`, type: "success" });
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
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        {/* Header Section */}
        <View style={styles.header}>
          <View style={styles.logoContainer}>
            <Text style={styles.logoText}>JotAI</Text>
          </View>

          <Text style={styles.title}>Verify Your Email</Text>
        </View>

        <OTPVerification
          email={email}
          onVerify={handleVerifyOtp}
          onResend={handleResendOtp}
          isLoading={isLoading || isResending}
          verifyButtonText="Verify Email"
        />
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
    justifyContent: "center",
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
});

export default VerifyEmailScreen;
