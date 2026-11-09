import React from 'react';
import { AuthPage } from './AuthPage';

interface SignInProps {
  onNavigateHome: () => void;
}

export const SignIn: React.FC<SignInProps> = ({ onNavigateHome }) => {
  return <AuthPage initialMode="signin" onNavigateHome={onNavigateHome} />;
};

export default SignIn;
