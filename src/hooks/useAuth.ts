import { RootState, useAppDispatch, useAppSelector } from '../store';
import { signIn, signOut, checkLoginStatus } from '../store/slices/authSlice';

export const useAuth = () => {
  const dispatch = useAppDispatch();
  const { token, isLoading } = useAppSelector((state: RootState) => state.auth);

  return {
    token,
    isLoading,
    signIn: (token: string) => dispatch(signIn(token)),
    signOut: () => dispatch(signOut()),
    checkLoginStatus: () => dispatch(checkLoginStatus()),
  };
};