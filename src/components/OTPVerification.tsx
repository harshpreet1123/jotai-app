import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { OtpInput } from 'react-native-otp-entry';
import { colors } from '../constants/colors';
import PrimaryButton from './PrimaryButton';

interface OTPVerificationProps {
  email: string;
  onVerify: (otp: string) => Promise<void>;
  onResend: () => Promise<void>;
  isLoading?: boolean;
  verifyButtonText?: string;
  description?: string;
}

const OTPVerification: React.FC<OTPVerificationProps> = ({
  email,
  onVerify,
  onResend,
  isLoading = false,
  verifyButtonText = "Verify",
  description = "Enter the 6-digit code sent to",
}) => {
  const [otp, setOtp] = useState('');
  const [isResending, setIsResending] = useState(false);
  const [resendTimer, setResendTimer] = useState(60);
  const [canResend, setCanResend] = useState(false);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    
    if (resendTimer > 0) {
      timer = setTimeout(() => {
        setResendTimer(resendTimer - 1);
      }, 1000);
    } else {
      setCanResend(true);
    }

    return () => clearTimeout(timer);
  }, [resendTimer]);

  const handleResendOtp = async () => {
    if (!canResend) return;
    
    setIsResending(true);
    setCanResend(false);
    setResendTimer(60);

    try {
      await onResend();
    } catch (error) {
      Alert.alert("Error", "Failed to resend OTP. Please try again later.");
    } finally {
      setIsResending(false);
    }
  };

  const handleVerify = async () => {
    if (otp.length !== 6) {
      Alert.alert("Invalid OTP", "Please enter a 6-digit code.");
      return;
    }

    try {
      await onVerify(otp);
    } catch (error) {
      // Error handling is done in the parent component
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.description}>
        {description} {email}
      </Text>

      <OtpInput
        numberOfDigits={6}
        onTextChange={setOtp}
        theme={{
          containerStyle: styles.otpInputContainer,
          pinCodeContainerStyle: styles.otpPinCodeContainer,
          pinCodeTextStyle: styles.otpPinCodeText,
          focusStickStyle: styles.focusStick,
          focusedPinCodeContainerStyle: styles.focusedPinCodeContainer,
        }}
        autoFocus={true}
      />

      <PrimaryButton
        title={isLoading ? "Verifying..." : verifyButtonText}
        onPress={handleVerify}
        disabled={isLoading || otp.length !== 6}
        fullWidth
        style={styles.verifyButton}
      />

      <View style={styles.resendContainer}>
        <Text style={styles.resendText}>Didn't receive the code? </Text>
        <TouchableOpacity
          onPress={handleResendOtp}
          disabled={isResending || !canResend}
        >
          <Text
            style={[
              styles.resendLink,
              (isResending || !canResend) && styles.disabledLink,
            ]}
          >
            {isResending 
              ? "Sending..." 
              : canResend 
                ? "Resend" 
                : `Resend in ${resendTimer}s`
            }
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: "center",
  },
  description: {
    fontSize: 16,
    color: colors.textSecondary,
    textAlign: "center",
    lineHeight: 24,
    marginBottom: 24,
  },
  otpInputContainer: {
    marginBottom: 24,
  },
  otpPinCodeContainer: {
    width: 50,
    height: 60,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    backgroundColor: colors.white,
  },
  otpPinCodeText: {
    fontSize: 20,
    color: colors.textPrimary,
    fontWeight: "bold",
  },
  focusStick: {
    backgroundColor: colors.primary,
  },
  focusedPinCodeContainer: {
    borderColor: colors.primary,
  },
  verifyButton: {
    marginBottom: 16,
  },
  resendContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: 24,
  },
  resendText: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  resendLink: {
    fontSize: 14,
    color: colors.primary,
    fontWeight: "500",
  },
  disabledLink: {
    color: colors.textSecondary,
  },
});

export default OTPVerification;