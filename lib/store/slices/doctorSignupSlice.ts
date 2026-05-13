// lib/store/slices/doctorSignupSlice.ts
import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { DoctorSignupFormData, DoctorSignupResponse, DoctorSignupError } from '@/lib/interface/doctor/doctor.interface';
import axios from 'axios';

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'https://api.mymedpal.wasikahmed.com';

interface DoctorSignupState {
  loading: boolean;
  error: string | null;
  success: boolean;
  data: DoctorSignupResponse | null;
  registeredEmail: string | null;
}

const initialState: DoctorSignupState = {
  loading: false,
  error: null,
  success: false,
  data: null,
  registeredEmail: null,
};

export const registerDoctor = createAsyncThunk<
  DoctorSignupResponse,
  DoctorSignupFormData,
  { rejectValue: DoctorSignupError }
>(
  'doctorSignup/register',
  async (formData, { rejectWithValue }) => {
    try {
      console.log('Registering doctor with:', {
        full_name: formData.fullName,
        email: formData.email,
        password: formData.password,
      });
      
      // Get CSRF token
      const csrfToken = document.cookie
        .split('; ')
        .find(row => row.startsWith('csrftoken='))
        ?.split('=')[1];
      
      const response = await axios.post(
        `${BASE_URL}/api/users/register/doctor/`,
        {
          full_name: formData.fullName,
          email: formData.email,
          password: formData.password,
        },
        {
          headers: {
            'Content-Type': 'application/json',
            ...(csrfToken && { 'X-CSRFTOKEN': csrfToken }),
          },
        }
      );
      
      console.log('Registration response:', response.data);
      return response.data;
    } catch (error: any) {
      console.error('Registration error:', error.response?.data || error.message);
      
      if (error.response) {
        return rejectWithValue(error.response.data);
      }
      
      return rejectWithValue({ message: 'Network error occurred. Please try again.' });
    }
  }
);

const doctorSignupSlice = createSlice({
  name: 'doctorSignup',
  initialState,
  reducers: {
    resetDoctorSignup: (state) => {
      state.loading = false;
      state.error = null;
      state.success = false;
      state.data = null;
      state.registeredEmail = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(registerDoctor.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = false;
      })
      .addCase(registerDoctor.fulfilled, (state, action: PayloadAction<DoctorSignupResponse>) => {
        state.loading = false;
        state.success = true;
        state.data = action.payload;
        state.registeredEmail = action.payload.email;
        state.error = null;
      })
      .addCase(registerDoctor.rejected, (state, action) => {
        state.loading = false;
        
        if (action.payload) {
          if (action.payload.email) {
            state.error = Array.isArray(action.payload.email) 
              ? action.payload.email[0] 
              : action.payload.email;
          } else if (action.payload.password) {
            state.error = Array.isArray(action.payload.password)
              ? action.payload.password[0]
              : action.payload.password;
          } else if (action.payload.full_name) {
            state.error = Array.isArray(action.payload.full_name)
              ? action.payload.full_name[0]
              : action.payload.full_name;
          } else if (action.payload.message) {
            state.error = action.payload.message;
          } else {
            state.error = 'Registration failed. Please check your information.';
          }
        } else {
          state.error = action.error.message || 'Registration failed';
        }
        
        state.success = false;
      });
  },
});

export const { resetDoctorSignup } = doctorSignupSlice.actions;
export default doctorSignupSlice.reducer;
