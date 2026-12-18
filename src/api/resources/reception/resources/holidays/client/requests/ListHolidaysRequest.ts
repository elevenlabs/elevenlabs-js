import { TimeOffType, timeOffType } from '../../../../../../types/TimeOffType';

export interface ListHolidaysRequest {
  /** The customer workspace a reseller's API key acts on. */
  xiWorkspaceId: string;
  /** Filter entries overlapping from this timestamp */
  startUnix?: number;
  /** Filter entries overlapping before this timestamp */
  endUnix?: number;
  /** Filter by type: location, staff, or asset */
  timeOffType?: TimeOffType;
  /** Filter by associated resource ID (staff/asset) */
  resourceId?: string;
  /** Filter by location ID */
  locationId?: string;
}
