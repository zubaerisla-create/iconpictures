// lib/store/slices/authApiSlice.ts
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'https://api.mymedpal.wasikahmed.com';

export const authApi = createApi({
  reducerPath: 'authApi',
  baseQuery: fetchBaseQuery({
    baseUrl: BASE_URL,
    prepareHeaders: (headers) => {
      headers.set('Content-Type', 'application/json');
      
      // Get CSRF token if needed
      const csrfToken = document.cookie
        .split('; ')
        .find(row => row.startsWith('csrftoken='))
        ?.split('=')[1];
      
      if (csrfToken) {
        headers.set('X-CSRFTOKEN', csrfToken);
      }
      
      return headers;
    },
  }),
  endpoints: (builder) => ({
    // Doctor Registration
    registerDoctor: builder.mutation({
      query: (credentials) => ({
        url: '/api/users/register/doctor/',
        method: 'POST',
        body: {
          full_name: credentials.fullName,
          email: credentials.email,
          password: credentials.password,
        },
      }),
    }),
    
    // OTP Verification
    verifyOTP: builder.mutation({
      query: ({ email, otp }) => ({
        url: '/api/users/auth/verify-otp/',
        method: 'POST',
        body: { email, otp },
      }),
    }),
    
    // Resend OTP
    resendOTP: builder.mutation({
      query: ({ email }) => ({
        url: '/api/users/auth/resend-otp/',
        method: 'POST',
        body: { email },
      }),
    }),
    
    // Login
    login: builder.mutation({
      query: (credentials) => ({
        url: '/api/users/login/',
        method: 'POST',
        body: credentials,
      }),
    }),

    // Password Reset
    resetPassword: builder.mutation({
      query: ({ email, otp, new_password }) => ({
        url: '/api/users/password/reset/',
        method: 'POST',
        body: { email, otp, new_password },
      }),
    }),
  }),
});

export const { 
  useRegisterDoctorMutation, 
  useVerifyOTPMutation, 
  useResendOTPMutation,
  useLoginMutation,
  useResetPasswordMutation, // Add this
} = authApi;
