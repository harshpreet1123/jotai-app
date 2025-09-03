
export interface BaseResponse<T = any> {
  data: T;
  message: string;
  success: boolean;
}

export interface ErrorResponse<T = any> {
  data: BaseResponse;
  status?: number
}


export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  name: string;
}

export type RegisterResponse = BaseResponse<void>; 

export interface UserResponse {
  _id: string;
  name: string;
  email: string;
  active: boolean;
  emailVerified: boolean;
  profileImage: string;
  isDeleted: boolean;
  createdAt: string;
  updatedAt: string;
  __v: number;
}

export interface LoginResponseData {
  accessToken: string;
  refreshToken: string;
  user: UserResponse;
}

export type LoginResponse = BaseResponse<LoginResponseData>;

export interface VerifyEmailRequest {
  email: string;
  otp: string;
}

export interface ForgotPasswordRequest {
  email: string;
}

export interface ResetPasswordRequest {
  email: string;
  otp: string;
  password: string;
}

export interface VerifyOtpRequest {
  email: string;
  otp: string;
  type: string;
}

export interface FileMetadata {
  size: number;
  format: string;
  cloudId: string;
}

export interface KnowledgeItem {
  _id: string;
  userId: string;
  type: string;
  originalName: string;
  url: string;
  size: number;
  mimeType: string;
  description: string;
  transcription: string;
  metadata: FileMetadata;
  isDeleted: boolean;
  createdAt: string;
  updatedAt: string;
}