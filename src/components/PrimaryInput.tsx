import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, ViewStyle, TextStyle, TextInputProps, TouchableOpacity } from 'react-native';
import { colors } from '../constants/colors';
import { Ionicons } from '@expo/vector-icons';

interface PrimaryInputProps extends TextInputProps {
  label?: string;
  error?: string;
  helperText?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  containerStyle?: ViewStyle;
  inputStyle?: TextStyle;
  labelStyle?: TextStyle;
  secureTextEntry?: boolean;
}

const PrimaryInput: React.FC<PrimaryInputProps> = ({
  label,
  error,
  helperText,
  leftIcon,
  rightIcon,
  containerStyle,
  inputStyle,
  labelStyle,
  secureTextEntry = false,
  style,
  ...textInputProps
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const [isPasswordVisible, setIsPasswordVisible] = useState(!secureTextEntry);

  const togglePasswordVisibility = () => {
    setIsPasswordVisible(!isPasswordVisible);
  };

  const getInputContainerStyle = (): ViewStyle => ({
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderWidth: 1.5,
    borderColor: error 
      ? colors.error 
      : isFocused 
        ? colors.borderFocus 
        : colors.border,
    borderRadius: 12,
    paddingHorizontal: 16,
    minHeight: 52,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: isFocused ? 0.1 : 0.05,
    shadowRadius: 2,
    elevation: isFocused ? 2 : 1,
  });

  const getInputStyle = (): TextStyle => ({
    flex: 1,
    fontSize: 16,
    color: colors.textPrimary,
    paddingVertical: 0,
  });

  const shouldShowPasswordToggle = secureTextEntry;
  
  const renderRightIcon = () => {
    if (shouldShowPasswordToggle) {
      return (
        <TouchableOpacity onPress={togglePasswordVisibility} style={styles.iconContainer}>
          {isPasswordVisible ? <Ionicons name='eye' size={20} color={colors.textTertiary} /> : <Ionicons name="eye-off" size={20} color={colors.textTertiary} />}
        </TouchableOpacity>
      );
    }
    
    return rightIcon ? <View style={styles.iconContainer}>{rightIcon}</View> : null;
  };

  return (
    <View style={[styles.container, containerStyle]}>
      {label && (
        <Text style={[styles.label, labelStyle]}>
          {label}
        </Text>
      )}
      
      <View style={[getInputContainerStyle(), style]}>
        {leftIcon && <View style={styles.iconContainer}>{leftIcon}</View>}
        
        <TextInput
          {...textInputProps}
          style={[getInputStyle(), inputStyle]}
          onFocus={(e) => {
            setIsFocused(true);
            textInputProps.onFocus?.(e);
          }}
          onBlur={(e) => {
            setIsFocused(false);
            textInputProps.onBlur?.(e);
          }}
          placeholderTextColor={colors.textPlaceholder}
          selectionColor={colors.primary}
          secureTextEntry={secureTextEntry && !isPasswordVisible}
        />
        
        {renderRightIcon()}
      </View>
      
      {(error || helperText) && (
        <Text style={[
          styles.helperText, 
          error && styles.errorText
        ]}>
          {error || helperText}
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: 8,
    marginLeft: 4,
  },
  iconContainer: {
    marginLeft: 12,
  },
  helperText: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 6,
    marginLeft: 4,
  },
  errorText: {
    color: colors.error,
  },
});

export default PrimaryInput;