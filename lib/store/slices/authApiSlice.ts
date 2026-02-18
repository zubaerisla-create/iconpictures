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
        url: '/api/users/register/verify-otp/',
        method: 'POST',
        body: { email, otp },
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
  }),
});

export const { 
  useRegisterDoctorMutation, 
  useVerifyOTPMutation, 
  useLoginMutation 
} = authApi;