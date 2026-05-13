// lib/store/slices/doctorApiSlice.ts
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { RootState } from '../store';

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'https://api.mymedpal.wasikahmed.com';

export const doctorApi = createApi({
  reducerPath: 'doctorApi',
  baseQuery: fetchBaseQuery({
    baseUrl: BASE_URL,
    prepareHeaders: (headers, { getState }) => {
      // Get token from Redux state
      const token = (getState() as RootState).auth.accessToken;
      
      if (token) {
        headers.set('Authorization', `Bearer ${token}`);
      }
      
      return headers;
    },
  }),
  tagTypes: ['DoctorProfile'], // For cache invalidation
  endpoints: (builder) => ({
    // Get Doctor Profile
    getDoctorProfile: builder.query({
      query: () => '/api/users/doctor/profile/',
      providesTags: ['DoctorProfile'],
    }),
    
    // Update Doctor Profile
    updateDoctorProfile: builder.mutation({
      query: (formData) => ({
        url: '/api/users/doctor/profile/',
        method: 'PATCH',
        body: formData,
      }),
      invalidatesTags: ['DoctorProfile'], // Invalidate cache after update
    }),
  }),
});

export const { 
  useGetDoctorProfileQuery,
  useUpdateDoctorProfileMutation 
} = doctorApi;
