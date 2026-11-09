import React, { useState } from 'react';
import { supabase } from '../supabaseClient';
import { ArrowLeft, Lock, Mail, AlertCircle, CheckCircle2 } from 'lucide-react';
import farmSunsetBg from '../assets/images/farm_sunset_bg.png';

interface AuthPageProps {
  initialMode?: 'signin' | 'signup';
  onNavigateHome: () => void;
}

export const AuthPage: React.FC<AuthPageProps> = ({
  initialMode = 'signin',
  onNavigateHome,
}) => {
  const [mode, setMode] = useState<'signin' | 'signup'>(initialMode);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setSuccessMessage(null);

    if (!email.trim() || !password.trim()) {
      setErrorMessage('Please enter both email and password.');
      return;
    }

    setLoading(true);

    try {
      if (mode === 'signup') {
        // 1) For Sign Up: Use supabase.auth.signUp({ email, password })
        const { data, error } = await supabase.auth.signUp({
          email: email.trim(),
          password,
        });

        if (error) {
          // 4) Add simple error handling: show a small error message under the form
          setErrorMessage(error.message);
          setLoading(false);
          return;
        }

        // If email confirmation is required by Supabase project settings
        if (data?.user && !data?.session) {
          setSuccessMessage('Account created! Please check your email to confirm your account.');
          setLoading(false);
          setTimeout(() => {
            // 3) Redirect user to the Home page ("/")
            window.history.pushState({}, '', '/');
            onNavigateHome();
          }, 2000);
          return;
        }

        // 3) After successful signup: Redirect user to the Home page ("/")
        window.history.pushState({}, '', '/');
        onNavigateHome();
      } else {
        // 2) For Sign In: Use supabase.auth.signInWithPassword({ email, password })
        const { error } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });

        if (error) {
          // 4) Add simple error handling: show a small error message under the form
          setErrorMessage(error.message);
          setLoading(false);
          return;
        }

        // 3) After successful login: Redirect user to the Home page ("/")
        window.history.pushState({}, '', '/');
        onNavigateHome();
      }
    } catch (err: any) {
      setErrorMessage(err?.message || 'An unexpected error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen text-[#222222] relative flex flex-col justify-center py-12 px-6 sm:px-8">
      {/* Background Image */}
      <div
        className="fixed inset-0 -z-10 bg-cover bg-center bg-no-repeat bg-fixed pointer-events-none select-none"
        style={{
          backgroundImage: `url(${farmSunsetBg})`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-white/20 via-white/35 to-white/50" />
      </div>

      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        {/* Back Link */}
        <button
          type="button"
          onClick={() => {
            window.history.pushState({}, '', '/');
            onNavigateHome();
          }}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#222222]/80 hover:text-[#1E4D2B] mb-6 transition-colors cursor-pointer bg-white/80 backdrop-blur-sm px-3 py-1.5 rounded-[6px] shadow-sm border border-white/80"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Home</span>
        </button>

        {/* Card Header */}
        <div className="bg-white/95 backdrop-blur-md rounded-[12px] p-8 shadow-xl border border-white/90">
          <div className="text-center mb-6">
            <span className="text-2xl font-bold tracking-tight text-[#1E4D2B]">
              AgriLoop
            </span>
            <h2 className="mt-2 text-xl font-bold text-[#222222] tracking-tight">
              {mode === 'signin' ? 'Sign in to your account' : 'Create an account'}
            </h2>
            <p className="mt-1 text-xs text-[#222222]/60">
              {mode === 'signin'
                ? 'Access your orders, track shipments, and saved preferences'
                : 'Join AgriLoop for sustainable farm & forest produce'}
            </p>
          </div>

          {/* Mode Switcher */}
          <div className="flex rounded-[6px] bg-neutral-100/90 p-1 mb-6 text-xs font-semibold">
            <button
              type="button"
              onClick={() => {
                setMode('signin');
                setErrorMessage(null);
                setSuccessMessage(null);
              }}
              className={`flex-1 py-2 text-center rounded-[5px] transition-all cursor-pointer ${
                mode === 'signin'
                  ? 'bg-white text-[#1E4D2B] shadow-sm'
                  : 'text-[#222222]/70 hover:text-[#222222]'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('signup');
                setErrorMessage(null);
                setSuccessMessage(null);
              }}
              className={`flex-1 py-2 text-center rounded-[5px] transition-all cursor-pointer ${
                mode === 'signup'
                  ? 'bg-white text-[#1E4D2B] shadow-sm'
                  : 'text-[#222222]/70 hover:text-[#222222]'
              }`}
            >
              Sign Up
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="email"
                className="block text-xs font-semibold uppercase tracking-wider text-[#222222]/80 mb-1"
              >
                Email Address
              </label>
              <div className="relative flex items-center">
                <Mail className="w-4 h-4 text-[#222222]/40 absolute left-3 pointer-events-none" />
                <input
                  id="email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your.email@example.com"
                  className="w-full pl-9 pr-3.5 py-2.5 text-sm bg-neutral-50/70 border border-[#222222]/15 rounded-[6px] focus:bg-white focus:outline-none focus:border-[#1E4D2B] transition-colors"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-xs font-semibold uppercase tracking-wider text-[#222222]/80 mb-1"
              >
                Password
              </label>
              <div className="relative flex items-center">
                <Lock className="w-4 h-4 text-[#222222]/40 absolute left-3 pointer-events-none" />
                <input
                  id="password"
                  type="password"
                  required
                  autoComplete={mode === 'signin' ? 'current-password' : 'new-password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-9 pr-3.5 py-2.5 text-sm bg-neutral-50/70 border border-[#222222]/15 rounded-[6px] focus:bg-white focus:outline-none focus:border-[#1E4D2B] transition-colors"
                />
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 px-4 bg-[#1E4D2B] text-white text-sm font-semibold rounded-[6px] hover:bg-[#163820] active:scale-[0.99] transition-all cursor-pointer shadow-sm hover:shadow-md disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {loading ? (
                  <span>Processing...</span>
                ) : mode === 'signin' ? (
                  <span>Sign In</span>
                ) : (
                  <span>Create Account</span>
                )}
              </button>
            </div>

            {/* 4) Small Error Message under the form if Supabase returns an error */}
            {errorMessage && (
              <div className="flex items-center justify-center gap-1.5 p-2.5 bg-red-50 border border-red-200 rounded-[6px] text-xs text-red-600 mt-3 animate-in fade-in duration-150">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            {/* Success Message */}
            {successMessage && (
              <div className="flex items-center justify-center gap-1.5 p-2.5 bg-emerald-50 border border-emerald-200 rounded-[6px] text-xs text-[#1E4D2B] mt-3 animate-in fade-in duration-150">
                <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                <span>{successMessage}</span>
              </div>
            )}
          </form>

          {/* Toggle Helper Link */}
          <div className="mt-6 text-center text-xs text-[#222222]/70 pt-4 border-t border-[#222222]/8">
            {mode === 'signin' ? (
              <p>
                Don&apos;t have an account?{' '}
                <button
                  type="button"
                  onClick={() => {
                    setMode('signup');
                    setErrorMessage(null);
                    setSuccessMessage(null);
                  }}
                  className="font-semibold text-[#1E4D2B] hover:underline cursor-pointer"
                >
                  Sign Up
                </button>
              </p>
            ) : (
              <p>
                Already have an account?{' '}
                <button
                  type="button"
                  onClick={() => {
                    setMode('signin');
                    setErrorMessage(null);
                    setSuccessMessage(null);
                  }}
                  className="font-semibold text-[#1E4D2B] hover:underline cursor-pointer"
                >
                  Sign In
                </button>
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
