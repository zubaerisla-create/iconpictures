'use client';

import { useAppDispatch } from '@/lib/store/hooks';
import { authApi } from '@/lib/store/slices/authApiSlice';
import { useEffect } from 'react';


export default function AuthProvider({ children }: { children: React.ReactNode }) {
  const dispatch = useAppDispatch();

  useEffect(() => {
    // Initialize auth state from localStorage
    const accessToken = localStorage.getItem('accessToken');
    const refreshToken = localStorage.getItem('refreshToken');
    
    if (accessToken && refreshToken) {
      // You might want to validate the token here
      // For now, we'll just set up the API with the token
      dispatch(authApi.util.resetApiState());
    }
  }, [dispatch]);

  return <>{children}</>;
}
