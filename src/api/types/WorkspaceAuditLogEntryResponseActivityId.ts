import * as core from '../../core';
import { AccountChangeActivityId, accountChangeActivityId } from './AccountChangeActivityId';
import { AuthenticationActivityId, authenticationActivityId } from './AuthenticationActivityId';
import {
  EntityManagementActivityId,
  entityManagementActivityId,
} from './EntityManagementActivityId';
import {
  UserAccessManagementActivityId,
  userAccessManagementActivityId,
} from './UserAccessManagementActivityId';
import { GroupManagementActivityId, groupManagementActivityId } from './GroupManagementActivityId';

/**
 * Activity ID
 */
export type WorkspaceAuditLogEntryResponseActivityId =
  | AccountChangeActivityId
  | AuthenticationActivityId
  | EntityManagementActivityId
  | UserAccessManagementActivityId
  | GroupManagementActivityId;

export const workspaceAuditLogEntryResponseActivityId: core.serialization.Schema<
  any,
  WorkspaceAuditLogEntryResponseActivityId
> = core.serialization.undiscriminatedUnion([
  core.serialization.lazy(() => accountChangeActivityId),
  core.serialization.lazy(() => authenticationActivityId),
  core.serialization.lazy(() => entityManagementActivityId),
  core.serialization.lazy(() => userAccessManagementActivityId),
  core.serialization.lazy(() => groupManagementActivityId),
]);
export const workspaceAuditLogEntryResponseActivityIdResponse =
  workspaceAuditLogEntryResponseActivityId;
export const workspaceAuditLogEntryResponseActivityIdRequest =
  workspaceAuditLogEntryResponseActivityId;
