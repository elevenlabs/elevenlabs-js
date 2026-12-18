import { AuditClassName, auditClassName } from '../../../../../../types/AuditClassName';
import { AuditActivityName, auditActivityName } from '../../../../../../types/AuditActivityName';

export interface ListAuditLogsRequest {
  /** Maximum number of entries per page */
  limit?: number;
  /** Cursor for the next page (from previous response) */
  cursor?: string;
  /** Only include entries at or after this time (ms since epoch) */
  timeFromUnixMs?: number;
  /** Only include entries at or before this time (ms since epoch) */
  timeToUnixMs?: number;
  /** Filter by actor user ID */
  actorUid?: string;
  /** Filter by OCSF event class name */
  className?: AuditClassName;
  /** Filter by audit activity name */
  activityName?: AuditActivityName;
}
