import React from 'react';
import { useField } from 'formik';
import { TextInputProps } from 'react-native';
import PrimaryInput from './PrimaryInput';

interface FormikInputProps extends Omit<TextInputProps, 'onChangeText' | 'onBlur' | 'value'> {
  name: string;
  label?: string;
  helperText?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

const FormikInput: React.FC<FormikInputProps> = ({ 
  name, 
  label,
  helperText,
  ...props 
}) => {
  const [field, meta, helpers] = useField(name);
  
  const hasError = meta.touched && !!meta.error;
  const errorMessage = hasError ? meta.error : undefined;

  return (
    <PrimaryInput
      {...props}
      label={label}
      value={field.value}
      onChangeText={(text) => helpers.setValue(text)}
      onBlur={() => helpers.setTouched(true)}
      error={errorMessage}
      helperText={!errorMessage ? helperText : undefined}
    />
  );
};

export default FormikInput;