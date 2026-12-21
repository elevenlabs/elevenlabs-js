import * as core from '../../core';
import {
  WorkspaceAuditLogEntryResponseActivityId,
  workspaceAuditLogEntryResponseActivityId,
} from './WorkspaceAuditLogEntryResponseActivityId';
import { SeverityId, severityId } from './SeverityId';
import { StatusId, statusId } from './StatusId';
import { ActorModel, actorModel } from './ActorModel';
import { DeviceModel, deviceModel } from './DeviceModel';
import { HttpRequestModel, httpRequestModel } from './HttpRequestModel';

/**
 * Audit log entry with Firestore document ID for API responses.
 */
export interface WorkspaceAuditLogEntryResponse {
  /** Event metadata */
  metadata?: Record<string, unknown>;
  /** Event time in milliseconds since epoch */
  time?: number;
  /** Activity ID */
  activityId: WorkspaceAuditLogEntryResponseActivityId;
  /** Activity name */
  activityName: string;
  /** Event category */
  categoryName?: string;
  /** Category UID for IAM */
  categoryUid?: number;
  /** Event class name */
  className?: string;
  /** Event class UID */
  classUid?: number;
  /** OCSF Severity levels.

Spec: https://schema.ocsf.io/1.6.0/objects/severity_id */
  severityId?: SeverityId;
  /** OCSF Status levels.

Spec: https://schema.ocsf.io/1.6.0/objects/status_id */
  statusId: StatusId;
  /** OCSF Actor object - describes the entity that performed the action.

Spec: https://schema.ocsf.io/1.6.0/objects/actor */
  actor: ActorModel;
  /** Device information */
  device?: DeviceModel;
  /** HTTP request details */
  httpRequest?: HttpRequestModel;
  /** Human-readable event description */
  message: string;
  /** Attributes not mapped to OCSF */
  unmapped?: Record<string, unknown>;
  /** Firestore document ID */
  id: string;
  /** Event time in human-readable RFC 3339 format, derived from 'time'. */
  timeDt?: string;
  /** OCSF type_uid is class_uid * 100 + activity_id. */
  typeUid?: number;
  /** OCSF type_name combines class_name and activity_name. */
  typeName?: string;
}
/**
 * zurg schema for the WorkspaceAuditLogEntryResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const workspaceAuditLogEntryResponse: core.serialization.Schema<
  any,
  WorkspaceAuditLogEntryResponse
> = core.serialization.object({
  metadata: core.serialization
    .record(core.serialization.string(), core.serialization.unknown())
    .optional(),
  time: core.serialization.number().optional(),
  activityId: core.serialization.property(
    'activity_id',
    core.serialization.lazy(() => workspaceAuditLogEntryResponseActivityId),
  ),
  activityName: core.serialization.property('activity_name', core.serialization.string()),
  categoryName: core.serialization.property(
    'category_name',
    core.serialization.string().optional(),
  ),
  categoryUid: core.serialization.property('category_uid', core.serialization.number().optional()),
  className: core.serialization.property('class_name', core.serialization.string().optional()),
  classUid: core.serialization.property('class_uid', core.serialization.number().optional()),
  severityId: core.serialization.property(
    'severity_id',
    core.serialization.lazy(() => severityId).optional(),
  ),
  statusId: core.serialization.property(
    'status_id',
    core.serialization.lazy(() => statusId),
  ),
  actor: core.serialization.lazy(() => actorModel),
  device: core.serialization.lazy(() => deviceModel).optional(),
  httpRequest: core.serialization.property(
    'http_request',
    core.serialization.lazy(() => httpRequestModel).optional(),
  ),
  message: core.serialization.string(),
  unmapped: core.serialization
    .record(core.serialization.string(), core.serialization.unknown())
    .optional(),
  id: core.serialization.string(),
  timeDt: core.serialization.property('time_dt', core.serialization.string().optional()),
  typeUid: core.serialization.property('type_uid', core.serialization.number().optional()),
  typeName: core.serialization.property('type_name', core.serialization.string().optional()),
});
export const workspaceAuditLogEntryResponseResponse = workspaceAuditLogEntryResponse;
export const workspaceAuditLogEntryResponseRequest = workspaceAuditLogEntryResponse;
