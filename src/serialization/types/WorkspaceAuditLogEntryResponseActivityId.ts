import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  workspaceAuditLogEntryResponseActivityIdRequest,
  workspaceAuditLogEntryResponseActivityIdResponse,
} from '../../api/types/WorkspaceAuditLogEntryResponseActivityId';
import type { AccountChangeActivityId } from './AccountChangeActivityId';
import type { AuthenticationActivityId } from './AuthenticationActivityId';
import type { EntityManagementActivityId } from './EntityManagementActivityId';
import type { GroupManagementActivityId } from './GroupManagementActivityId';
import type { UserAccessManagementActivityId } from './UserAccessManagementActivityId';

export const WorkspaceAuditLogEntryResponseActivityId: core.serialization.Schema<
  WorkspaceAuditLogEntryResponseActivityId.Raw,
  ElevenLabs.WorkspaceAuditLogEntryResponseActivityId
> = workspaceAuditLogEntryResponseActivityIdResponse;

export declare namespace WorkspaceAuditLogEntryResponseActivityId {
  export type Raw =
    | AccountChangeActivityId.Raw
    | AuthenticationActivityId.Raw
    | EntityManagementActivityId.Raw
    | UserAccessManagementActivityId.Raw
    | GroupManagementActivityId.Raw;
}
