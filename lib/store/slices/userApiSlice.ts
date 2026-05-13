// lib/store/slices/userApiSlice.ts
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { RootState } from '../store';

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'https://api.mymedpal.wasikahmed.com';

export const userApi = createApi({
  reducerPath: 'userApi',
  baseQuery: fetchBaseQuery({
    baseUrl: BASE_URL,
    prepareHeaders: (headers, { getState }) => {
      const token = (getState() as RootState).auth.accessToken;
      if (token) {
        headers.set('Authorization', `Bearer ${token}`);
      }
      headers.set('Content-Type', 'application/json');
      return headers;
    },
  }),
  tagTypes: ['User'],
  endpoints: (builder) => ({
    // Get current user
    getCurrentUser: builder.query({
      query: () => '/api/users/account/me/',
      providesTags: ['User'],
    }),
    
    // Update current user (PATCH)
    updateCurrentUser: builder.mutation({
      query: (userData) => ({
        url: '/api/users/account/me/',
        method: 'PATCH',
        body: userData, // This will be { full_name: string, phone_number: string }
      }),
      invalidatesTags: ['User'],
    }),
  }),
});

export const { 
  useGetCurrentUserQuery, 
  useUpdateCurrentUserMutation 
} = userApi;
