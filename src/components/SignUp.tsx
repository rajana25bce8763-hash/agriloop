import React from 'react';
import { AuthPage } from './AuthPage';

interface SignUpProps {
  onNavigateHome: () => void;
}

export const SignUp: React.FC<SignUpProps> = ({ onNavigateHome }) => {
  return <AuthPage initialMode="signup" onNavigateHome={onNavigateHome} />;
};

export default SignUp;
