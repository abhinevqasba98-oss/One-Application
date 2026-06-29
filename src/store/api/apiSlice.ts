import { createApi, fakeBaseQuery } from '@reduxjs/toolkit/query/react';
import {
  createApplication,
  getAllApplications,
  removeApplication,
  removeManyApplications,
  updateApplication,
} from '@/services/applicationService';
import {
  createCredential,
  getAllCredentials,
  removeCredential,
} from '@/services/credentialService';
import { getAllUsers } from '@/services/userService';
import { getAllRoles, getRoleAccessMap, updateRoleAccess } from '@/services/roleService';
import { updateUser as updateUserRecord } from '@/services/userService';
import { getAllAuditLogs } from '@/services/auditService';
import { runSyncQuery } from '@/store/api/syncHandler';
import type { Application, ApplicationFormData } from '@/types/application';
import type { Credential, CredentialFormData } from '@/types/credential';
import type { Role } from '@/types';
import type { Permission } from '@/constants/permissions';

export const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery: fakeBaseQuery(),
  tagTypes: ['Application', 'Credential', 'User', 'Role', 'Audit'],
  endpoints: (builder) => ({
    getApplications: builder.query<Application[], void>({
      queryFn: () => runSyncQuery(() => getAllApplications()),
      providesTags: ['Application'],
    }),

    createApplication: builder.mutation<Application, ApplicationFormData>({
      queryFn: (data) => runSyncQuery(() => createApplication(data)),
      invalidatesTags: ['Application'],
    }),

    updateApplication: builder.mutation<
      Application,
      { id: string; data: ApplicationFormData }
    >({
      queryFn: ({ id, data }) => runSyncQuery(() => updateApplication(id, data)),
      invalidatesTags: ['Application'],
    }),

    deleteApplications: builder.mutation<{ deletedIds: string[] }, string[]>({
      queryFn: (ids) =>
        runSyncQuery(() => {
          if (ids.length === 1) {
            removeApplication(ids[0]);
          } else {
            removeManyApplications(ids);
          }
          return { deletedIds: ids };
        }),
      invalidatesTags: ['Application'],
    }),

    getCredentials: builder.query<Credential[], void>({
      queryFn: () => runSyncQuery(() => getAllCredentials()),
      providesTags: ['Credential'],
    }),

    createCredential: builder.mutation<Credential, CredentialFormData>({
      queryFn: (data) => runSyncQuery(() => createCredential(data)),
      invalidatesTags: ['Credential'],
    }),

    deleteCredential: builder.mutation<{ id: string }, string>({
      queryFn: (id) =>
        runSyncQuery(() => {
          removeCredential(id);
          return { id };
        }),
      invalidatesTags: ['Credential'],
    }),

    getUsers: builder.query<ReturnType<typeof getAllUsers>, void>({
      queryFn: () => runSyncQuery(() => getAllUsers()),
      providesTags: ['User'],
    }),

    getRoles: builder.query<ReturnType<typeof getAllRoles>, void>({
      queryFn: () => runSyncQuery(() => getAllRoles()),
      providesTags: ['Role'],
    }),

    getRoleAccess: builder.query<ReturnType<typeof getRoleAccessMap>, void>({
      queryFn: () => runSyncQuery(() => getRoleAccessMap()),
      providesTags: ['Role'],
    }),

    updateRoleAccess: builder.mutation<
      ReturnType<typeof updateRoleAccess>,
      { role: Role; permissions: Permission[]; managerRole: Role }
    >({
      queryFn: ({ role, permissions, managerRole }) =>
        runSyncQuery(() => updateRoleAccess(role, permissions, managerRole)),
      invalidatesTags: ['Role'],
    }),

    updateUserRole: builder.mutation<
      ReturnType<typeof updateUserRecord>,
      { id: string; role: Role }
    >({
      queryFn: ({ id, role }) => runSyncQuery(() => updateUserRecord(id, { role })),
      invalidatesTags: ['User'],
    }),

    getAuditLogs: builder.query<ReturnType<typeof getAllAuditLogs>, void>({
      queryFn: () => runSyncQuery(() => getAllAuditLogs()),
      providesTags: ['Audit'],
    }),
  }),
});

export const {
  useGetApplicationsQuery,
  useCreateApplicationMutation,
  useUpdateApplicationMutation,
  useDeleteApplicationsMutation,
  useGetCredentialsQuery,
  useCreateCredentialMutation,
  useDeleteCredentialMutation,
  useGetUsersQuery,
  useGetRolesQuery,
  useGetRoleAccessQuery,
  useUpdateRoleAccessMutation,
  useUpdateUserRoleMutation,
  useGetAuditLogsQuery,
} = apiSlice;
