// lib/store/slices/availabilityApiSlice.ts
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { RootState } from '../store';

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'https://api.mymedpal.wasikahmed.com';

export interface AvailabilitySlot {
  id?: string;
  day_of_week: number; // 0=Monday, 1=Tuesday, 2=Wednesday, 3=Thursday, 4=Friday, 5=Saturday, 6=Sunday
  day_display?: string;
  start_time: string; // Format: "HH:MM:SS" (24-hour)
  end_time: string;   // Format: "HH:MM:SS" (24-hour)
  is_active: boolean;
}

export const availabilityApi = createApi({
  reducerPath: 'availabilityApi',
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
  tagTypes: ['Availability'],
  endpoints: (builder) => ({
    // Get all availability slots
    getAvailability: builder.query<AvailabilitySlot[], void>({
      query: () => '/api/consultations/availability/',
      providesTags: ['Availability'],
    }),

    // Create a new availability slot
    createAvailability: builder.mutation<AvailabilitySlot, Partial<AvailabilitySlot>>({
      query: (availability) => ({
        url: '/api/consultations/availability/',
        method: 'POST',
        body: availability,
      }),
      invalidatesTags: ['Availability'],
    }),

    // Update an availability slot
    updateAvailability: builder.mutation<AvailabilitySlot, { id: string; data: Partial<AvailabilitySlot> }>({
      query: ({ id, data }) => ({
        url: `/api/consultations/availability/${id}/`,
        method: 'PATCH',
        body: data,
      }),
      invalidatesTags: ['Availability'],
    }),

    // Delete an availability slot
    deleteAvailability: builder.mutation<void, string>({
      query: (id) => ({
        url: `/api/consultations/availability/${id}/`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Availability'],
    }),
  }),
});

export const {
  useGetAvailabilityQuery,
  useCreateAvailabilityMutation,
  useUpdateAvailabilityMutation,
  useDeleteAvailabilityMutation,
} = availabilityApi;
