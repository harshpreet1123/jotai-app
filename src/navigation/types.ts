// Root Stack Param List
export type RootStackParamList = {
  Auth: undefined;
  Main: undefined;
  Extra: undefined;
};

// Auth Stack Param List
export type AuthStackParamList = {
  Login: undefined;
  Register: undefined;
  VerifyEmail: {email: string};
  ForgotPassword: undefined;
  ResetPassword: {email: string, otp: string};
};

// Main Stack Param List
export type MainStackParamList = {
  Home: undefined;
  Profile: undefined;
  Add: undefined;
  Notes: undefined;
};