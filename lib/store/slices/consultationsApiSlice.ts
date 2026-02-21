// lib/store/slices/consultationsApiSlice.ts
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { RootState } from '../store';

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'https://api.mymedpal.wasikahmed.com';

export interface Consultation {
  id: string;
  doctor: string;
  doctor_name: string;
  patient_name: string;
  date: string;
  start_time: string;
  end_time: string;
  status: 'PENDING' | 'CONFIRMED' | 'COMPLETED' | 'CANCELLED';
  status_display: string;
  consultation_type: 'VIDEO' | 'AUDIO' | 'CHAT';
}

export interface UpdateStatusRequest {
  status: 'PENDING' | 'CONFIRMED' | 'COMPLETED' | 'CANCELLED';
}

export interface StartCallRequest {
  call_type: 'AUDIO' | 'VIDEO';
}

export interface CallActionRequest {
  channel_name: string;
}

export const consultationsApi = createApi({
  reducerPath: 'consultationsApi',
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
  tagTypes: ['Consultations'],
  endpoints: (builder) => ({
    // List all consultations with filters
    listConsultations: builder.query<Consultation[], { status?: string }>({
      query: (params) => {
        const queryParams = new URLSearchParams();
        if (params.status) queryParams.append('status', params.status);
        
        return `/api/consultations/list/?${queryParams.toString()}`;
      },
      // The API returns an array directly, not a paginated response
      transformResponse: (response: any) => {
        console.log('Raw API response:', response);
        // If response is an array, return it directly
        if (Array.isArray(response)) {
          return response;
        }
        // If response has a results property (paginated), return results
        if (response && response.results) {
          return response.results;
        }
        // Otherwise return empty array
        return [];
      },
      providesTags: (result) => {
        if (result && Array.isArray(result)) {
          return [
            ...result.map(({ id }) => ({ type: 'Consultations' as const, id })),
            { type: 'Consultations', id: 'LIST' },
          ];
        }
        return [{ type: 'Consultations', id: 'LIST' }];
      },
    }),

    // Get single consultation
    getConsultation: builder.query<Consultation, string>({
      query: (id) => `/api/consultations/${id}/`,
      providesTags: (result, error, id) => [{ type: 'Consultations', id }],
    }),

    // Update consultation status
    updateConsultationStatus: builder.mutation<Consultation, { id: string; status: UpdateStatusRequest }>({
      query: ({ id, status }) => ({
        url: `/api/consultations/${id}/status/`,
        method: 'PATCH',
        body: status,
      }),
      invalidatesTags: (result, error, { id }) => [
        { type: 'Consultations', id },
        { type: 'Consultations', id: 'LIST' },
      ],
    }),

    // Delete consultation
    deleteConsultation: builder.mutation<void, string>({
      query: (id) => ({
        url: `/api/consultations/${id}/`,
        method: 'DELETE',
      }),
      invalidatesTags: [{ type: 'Consultations', id: 'LIST' }],
    }),

    // Start call
    startCall: builder.mutation<void, { consultationId: string; body: StartCallRequest }>({
      query: ({ consultationId, body }) => ({
        url: `/api/communication/consultations/${consultationId}/call/start/`,
        method: 'POST',
        body,
      }),
    }),

    // Call actions (accept/reject/end)
    callAction: builder.mutation<void, { action: 'accept' | 'reject' | 'end'; body: CallActionRequest }>({
      query: ({ action, body }) => ({
        url: `/api/communication/call/${action}/`,
        method: 'POST',
        body,
      }),
    }),
  }),
});

export const {
  useListConsultationsQuery,
  useGetConsultationQuery,
  useUpdateConsultationStatusMutation,
  useDeleteConsultationMutation,
  useStartCallMutation,
  useCallActionMutation,
} = consultationsApi;