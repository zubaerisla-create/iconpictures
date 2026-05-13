import { fetchBaseQuery } from '@reduxjs/toolkit/query';
import type { BaseQueryFn, FetchArgs, FetchBaseQueryError } from '@reduxjs/toolkit/query';
import { Mutex } from 'async-mutex';

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'https://api.mymedpal.wasikahmed.com';

// Create a mutex to prevent multiple refresh requests
const mutex = new Mutex();

const baseQuery = fetchBaseQuery({
  baseUrl: BASE_URL,
  credentials: 'include', // Important for CORS
  prepareHeaders: (headers) => {
    // Get token from localStorage
    const token = localStorage.getItem('accessToken');
    
    // Set default headers
    headers.set('Content-Type', 'application/json');
    headers.set('Accept', 'application/json');
    
    // Add authorization token if available
    if (token) {
      headers.set('Authorization', `Bearer ${token}`);
    }
    
    return headers;
  },
});

export const baseQueryWithReauth: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extraOptions) => {
  // Wait for mutex to avoid multiple refresh requests
  await mutex.waitForUnlock();
  
  let result = await baseQuery(args, api, extraOptions);
  
  // Check for 401 Unauthorized
  if (result.error && result.error.status === 401) {
    // Check if we can refresh the token
    if (!mutex.isLocked()) {
      const release = await mutex.acquire();
      
      try {
        const refreshToken = localStorage.getItem('refreshToken');
        
        if (refreshToken) {
          // Try to refresh the token
          const refreshResult = await baseQuery(
            {
              url: '/api/auth/token/refresh/',
              method: 'POST',
              body: { refresh: refreshToken },
            },
            api,
            extraOptions
          );
          
          if (refreshResult.data) {
            const { access } = refreshResult.data as { access: string };
            
            // Store the new token
            localStorage.setItem('accessToken', access);
            
            // Retry the original request with the new token
            result = await baseQuery(args, api, extraOptions);
          } else {
            // Refresh failed - redirect to login
            localStorage.removeItem('accessToken');
            localStorage.removeItem('refreshToken');
            window.location.href = '/auth/sign-in';
          }
        } else {
          // No refresh token - redirect to login
          window.location.href = '/auth/sign-in';
        }
      } finally {
        release();
      }
    } else {
      // Wait for the refresh to complete
      await mutex.waitForUnlock();
      result = await baseQuery(args, api, extraOptions);
    }
  }
  
  return result;
};
