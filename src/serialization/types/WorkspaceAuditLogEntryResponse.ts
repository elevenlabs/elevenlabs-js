import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  workspaceAuditLogEntryResponseRequest,
  workspaceAuditLogEntryResponseResponse,
} from '../../api/types/WorkspaceAuditLogEntryResponse';
import type { ActorModel } from './ActorModel';
import type { DeviceModel } from './DeviceModel';
import type { HttpRequestModel } from './HttpRequestModel';
import type { SeverityId } from './SeverityId';
import type { StatusId } from './StatusId';
import type { WorkspaceAuditLogEntryResponseActivityId } from './WorkspaceAuditLogEntryResponseActivityId';

export const WorkspaceAuditLogEntryResponse: core.serialization.Schema<
  WorkspaceAuditLogEntryResponse.Raw,
  ElevenLabs.WorkspaceAuditLogEntryResponse
> = workspaceAuditLogEntryResponseResponse;

export declare namespace WorkspaceAuditLogEntryResponse {
  export interface Raw {
    metadata?: Record<string, unknown> | null;
    time?: number | null;
    activity_id: WorkspaceAuditLogEntryResponseActivityId.Raw;
    activity_name: string;
    category_name?: string | null;
    category_uid?: number | null;
    class_name?: string | null;
    class_uid?: number | null;
    severity_id?: SeverityId.Raw | null;
    status_id: StatusId.Raw;
    actor: ActorModel.Raw;
    device?: DeviceModel.Raw | null;
    http_request?: HttpRequestModel.Raw | null;
    message: string;
    unmapped?: Record<string, unknown> | null;
    id: string;
    time_dt?: string | null;
    type_uid?: number | null;
    type_name?: string | null;
  }
}
