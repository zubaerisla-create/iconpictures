// lib/store/slices/agoraApiSlice.ts
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { RootState } from '../store';

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'https://api.mymedpal.wasikahmed.com';

export interface AgoraTokenResponse {
  token: string;
  channel_name: string;
  uid: number;
  app_id: string;
  expiration: number;
}

export const agoraApi = createApi({
  reducerPath: 'agoraApi',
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
  endpoints: (builder) => ({
    // Generate Agora token for a channel
    generateAgoraToken: builder.mutation<AgoraTokenResponse, { 
      channel_name: string; 
      uid?: number;
      role?: number;
    }>({
      query: (body) => ({
        url: '/api/agora/token/', // You'll need to create this endpoint on your backend
        method: 'POST',
        body,
      }),
    }),

    // Alternatively, if your backend has a direct endpoint for consultation calls
    getCallToken: builder.query<AgoraTokenResponse, string>({
      query: (consultationId) => `/api/communication/consultations/${consultationId}/token/`,
    }),
  }),
});

export const { 
  useGenerateAgoraTokenMutation,
  useGetCallTokenQuery,
} = agoraApi;
