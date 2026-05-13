import { api } from '../apiSlice';

// Types for API requests and responses
interface DoctorProfile {
  id: string;
  national_id: string | null;
  medical_license_number: string | null;
  mdcn_number: string | null;
  specialization: string;
  degree: string;
  years_of_experience: number;
  country: string;
  current_hospital: string;
  bio: string;
  license_document: string | null;
  is_verified: boolean;
  is_profile_info_complete: boolean;
}

interface PatientProfile {
  id: string;
  date_of_birth: string | null;
  gender: string | null;
  blood_group: string | null;
  address: string | null;
  medical_history: string | null;
  is_profile_info_complete: boolean;
}

export interface AdminUser {
  id: string;
  email: string;
  full_name: string;
  role: string;
  is_active: boolean;
  date_joined: string;
  patient_profile: PatientProfile | null;
  doctor_profile: DoctorProfile | null;
}

export interface GetUsersParams {
  role?: string;
  is_active?: boolean;
  doctor_profile__is_verified?: boolean;
  search?: string;
  page?: number;
  page_size?: number;
}

export interface CreateUserData {
  email: string;
  full_name: string;
  password: string;
  role: string;
  send_invite?: boolean;
}

export interface UpdateUserData {
  full_name?: string;
  email?: string;
  role?: string;
  is_active?: boolean;
}

export interface ToggleStatusData {
  is_active: boolean;
}

// Interface for doctor verification data
export interface VerifyDoctorData {
  national_id: string;
  medical_license_number: string;
  mdcn_number: string;
  specialization: string;
  degree: string;
  years_of_experience: number;
  country: string;
  current_hospital: string;
  bio: string;
  license_document: string;
}

export interface ApiResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

// Define tag types
type TagTypes = 'Users';

export const adminApiSlice = api.injectEndpoints({
  endpoints: (builder) => ({
    // Get all users with filters
    getAdminUsers: builder.query<AdminUser[], GetUsersParams>({
      query: (params) => {
        // Clean up params - remove undefined values
        const cleanParams = Object.fromEntries(
          Object.entries(params).filter(([_, v]) => v !== undefined && v !== '')
        );
        
        return {
          url: '/users/admin/users/',
          params: cleanParams,
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('accessToken') || sessionStorage.getItem('accessToken')}`
          }
        };
      },
      providesTags: (result) =>
        result
          ? [
              ...result.map(({ id }) => ({ type: 'Users' as const, id })),
              { type: 'Users' as const, id: 'LIST' },
            ]
          : [{ type: 'Users' as const, id: 'LIST' }],
    }),

    // Get single user by ID
    getUserById: builder.query<AdminUser, string>({
      query: (id) => ({
        url: `/users/admin/users/${id}/`,
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('accessToken') || sessionStorage.getItem('accessToken')}`
        }
      }),
      providesTags: (result, error, id) => [{ type: 'Users' as const, id }],
    }),

    // Create new user
    createUser: builder.mutation<AdminUser, CreateUserData>({
      query: (data) => ({
        url: '/users/admin/users/',
        method: 'POST',
        body: data,
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('accessToken') || sessionStorage.getItem('accessToken')}`,
          'Content-Type': 'application/json',
        },
      }),
      invalidatesTags: [{ type: 'Users' as const, id: 'LIST' }],
    }),

    // Update user
    updateUser: builder.mutation<AdminUser, { id: string; data: UpdateUserData }>({
      query: ({ id, data }) => ({
        url: `/users/admin/users/${id}/`,
        method: 'PATCH',
        body: data,
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('accessToken') || sessionStorage.getItem('accessToken')}`,
          'Content-Type': 'application/json',
        },
      }),
      invalidatesTags: (result, error, { id }) => [
        { type: 'Users' as const, id },
        { type: 'Users' as const, id: 'LIST' },
      ],
    }),

    // Delete user
    deleteUser: builder.mutation<void, string>({
      query: (id) => ({
        url: `/users/admin/users/${id}/`,
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('accessToken') || sessionStorage.getItem('accessToken')}`,
        },
      }),
      invalidatesTags: [{ type: 'Users' as const, id: 'LIST' }],
    }),

    // Toggle user active status
    toggleUserStatus: builder.mutation<AdminUser, { id: string; is_active: boolean }>({
      query: ({ id, is_active }) => ({
        url: `/users/admin/users/${id}/toggle-status/`,
        method: 'POST',
        body: { is_active },
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('accessToken') || sessionStorage.getItem('accessToken')}`,
          'Content-Type': 'application/json',
        },
      }),
      invalidatesTags: (result, error, { id }) => [
        { type: 'Users' as const, id },
        { type: 'Users' as const, id: 'LIST' },
      ],
    }),

    // Bulk delete users
    bulkDeleteUsers: builder.mutation<void, string[]>({
      query: (ids) => ({
        url: '/users/admin/users/bulk-delete/',
        method: 'POST',
        body: { ids },
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('accessToken') || sessionStorage.getItem('accessToken')}`,
          'Content-Type': 'application/json',
        },
      }),
      invalidatesTags: [{ type: 'Users' as const, id: 'LIST' }],
    }),

    // Export users data
    exportUsers: builder.query<Blob, GetUsersParams>({
      query: (params) => ({
        url: '/users/admin/users/export/',
        params: params,
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('accessToken') || sessionStorage.getItem('accessToken')}`,
        },
        responseHandler: (response) => response.blob(),
      }),
    }),

    // Get user statistics
    getUserStats: builder.query<{
      total_users: number;
      active_users: number;
      inactive_users: number;
      verified_doctors: number;
      by_role: Record<string, number>;
    }, void>({
      query: () => ({
        url: '/users/admin/users/stats/',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('accessToken') || sessionStorage.getItem('accessToken')}`
        }
      }),
      providesTags: [{ type: 'Users' as const, id: 'STATS' }],
    }),

    // Verify doctor - CORRECTED: PATCH method with request body
    verifyDoctor: builder.mutation<DoctorProfile, { id: string; data: VerifyDoctorData }>({
      query: ({ id, data }) => ({
        url: `/users/admin/doctors/${id}/verify/`,
        method: 'PATCH',
        body: data,
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('accessToken') || sessionStorage.getItem('accessToken')}`,
          'Content-Type': 'application/json',
        },
      }),
      invalidatesTags: (result, error, { id }) => [
        { type: 'Users' as const, id },
        { type: 'Users' as const, id: 'LIST' },
      ],
    }),
  }),
});

export const {
  useGetAdminUsersQuery,
  useGetUserByIdQuery,
  useCreateUserMutation,
  useUpdateUserMutation,
  useDeleteUserMutation,
  useToggleUserStatusMutation,
  useBulkDeleteUsersMutation,
  useExportUsersQuery,
  useGetUserStatsQuery,
  useVerifyDoctorMutation,
} = adminApiSlice;
