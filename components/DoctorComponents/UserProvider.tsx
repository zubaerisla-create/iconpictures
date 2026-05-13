// components/UserProvider.tsx
"use client";

import { useEffect } from 'react';
import { useAppSelector, useAppDispatch } from '@/lib/store/hooks';
import { useGetCurrentUserQuery } from '@/lib/store/slices/userApiSlice';
import { updateUser } from '@/lib/store/slices/authSlice';

export function UserProvider({ children }: { children: React.ReactNode }) {
  const dispatch = useAppDispatch();
  const { accessToken, user } = useAppSelector((state) => state.auth);
  
  const { data: userData, isLoading } = useGetCurrentUserQuery(undefined, {
    skip: !accessToken || (user?.full_name ? true : false), // Skip if we already have full_name
  });

  useEffect(() => {
    if (userData && (!user?.full_name || user?.full_name !== userData.full_name)) {
      console.log('Updating user with full data:', userData);
      dispatch(updateUser({
        full_name: userData.full_name,
        phone_number: userData.phone_number,
        is_user_info_complete: userData.is_user_info_complete,
      }));
    }
  }, [userData, user, dispatch]);

  return <>{children}</>;
}
