import { api } from './axios';
import type { ApiSuccess, AuthUser } from '../types';

export type LoginSession = {
  user: AuthUser;
  accessToken: string;
};

export const authApi = api.injectEndpoints({
  endpoints: (builder) => ({
    login: builder.mutation<ApiSuccess<LoginSession>, { email: string; password: string }>({
      query: (body) => ({ url: '/auth/login', method: 'POST', data: body }),
    }),
    forgotPassword: builder.mutation<ApiSuccess<Record<string, never>>, { email: string }>({
      query: (body) => ({ url: '/auth/forgot-password', method: 'POST', data: body }),
    }),
    resetPassword: builder.mutation<
      ApiSuccess<Record<string, never>>,
      { email: string; code: string; newPassword: string }
    >({
      query: (body) => ({ url: '/auth/reset-password', method: 'POST', data: body }),
    }),
    changePassword: builder.mutation<
      ApiSuccess<Record<string, never>>,
      { currentPassword: string; newPassword: string }
    >({
      query: (body) => ({ url: '/auth/change-password', method: 'PATCH', data: body }),
    }),
    logout: builder.mutation<ApiSuccess<Record<string, never>>, void>({
      query: () => ({ url: '/auth/logout', method: 'POST' }),
    }),
    me: builder.query<ApiSuccess<AuthUser>, string>({
      query: () => ({ url: '/auth/me' }),
      providesTags: ['Auth'],
    }),
  }),
});

export const {
  useLoginMutation,
  useForgotPasswordMutation,
  useResetPasswordMutation,
  useChangePasswordMutation,
  useLogoutMutation,
  useMeQuery,
} = authApi;
