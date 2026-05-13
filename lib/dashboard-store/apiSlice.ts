import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import type { RootState } from '../store/store'
import { Mutex } from 'async-mutex'

const mutex = new Mutex()

interface LoginRequest {
  email: string
  password: string
}

interface User {
  id: string
  email: string
  role: string
  is_user_info_complete: boolean
  is_profile_info_complete: boolean
  is_verified: boolean
}

interface LoginResponse {
  refresh: string
  access: string
  user: User
}

// Create a base query with token handling
const baseQuery = fetchBaseQuery({
  baseUrl: 'https://api.mymedpal.wasikahmed.com/api',
  prepareHeaders: (headers, { getState }) => {
    // Get token from Redux state first, then localStorage as fallback
    const token = (getState() as RootState).auth.accessToken || 
                  localStorage.getItem('accessToken') || 
                  sessionStorage.getItem('accessToken');
    
    if (token) {
      headers.set('Authorization', `Bearer ${token}`);
    }
    
    headers.set('Content-Type', 'application/json');
    
    // Only add CSRF token if it exists (don't hardcode)
    const csrfToken = localStorage.getItem('csrfToken');
    if (csrfToken) {
      headers.set('X-CSRFToken', csrfToken);
    }
    
    return headers;
  },
})

// Base query with reauthentication
const baseQueryWithReauth = async (args: any, api: any, extraOptions: any) => {
  await mutex.waitForUnlock()
  let result = await baseQuery(args, api, extraOptions)
  
  // If we get a 401 error, try to refresh the token
  if (result.error && result.error.status === 401) {
    if (!mutex.isLocked()) {
      const release = await mutex.acquire()
      try {
        const refreshToken = localStorage.getItem('refreshToken') || 
                            (api.getState() as RootState).auth.refreshToken
        
        if (refreshToken) {
          // Try to refresh the token
          const refreshResult = await baseQuery(
            {
              url: '/users/token/refresh/',
              method: 'POST',
              body: { refresh: refreshToken },
            },
            api,
            extraOptions
          )
          
          if (refreshResult.data) {
            const { access } = refreshResult.data as { access: string }
            
            // Update token in storage
            localStorage.setItem('accessToken', access)
            
            // Retry the original request with new token
            result = await baseQuery(args, api, extraOptions)
          } else {
            // Refresh failed - logout
            api.dispatch({ type: 'auth/logout' })
          }
        } else {
          // No refresh token - logout
          api.dispatch({ type: 'auth/logout' })
        }
      } finally {
        release()
      }
    } else {
      await mutex.waitForUnlock()
      result = await baseQuery(args, api, extraOptions)
    }
  }
  
  return result
}

export const api = createApi({
  reducerPath: 'dashboardApi',
  baseQuery: baseQueryWithReauth,
  tagTypes: ['Users', 'Profile'],
  endpoints: (builder) => ({
    login: builder.mutation<LoginResponse, LoginRequest>({
      query: (credentials) => ({
        url: '/users/login/',
        method: 'POST',
        body: credentials,
      }),
      // Transform the response and save tokens
      transformResponse: (response: LoginResponse) => {
        // Save tokens to localStorage immediately upon successful login
        if (response.access && response.refresh) {
          localStorage.setItem('accessToken', response.access)
          localStorage.setItem('refreshToken', response.refresh)
          localStorage.setItem('user', JSON.stringify(response.user))
        }
        return response
      },
    }),
  }),
})

export const { useLoginMutation } = api
