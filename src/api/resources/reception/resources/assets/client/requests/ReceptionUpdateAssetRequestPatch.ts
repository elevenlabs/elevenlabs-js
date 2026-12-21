import {
  ReceptionGroupMembership,
  receptionGroupMembership,
} from '../../../../../../types/ReceptionGroupMembership';
import { StrippedStr } from '../../../../../../types/StrippedStr';
import { WorkingHours, workingHours } from '../../../../../../types/WorkingHours';

export interface ReceptionUpdateAssetRequestPatch {
  /** The customer workspace a reseller's API key acts on. */
  xiWorkspaceId: string;
  /** Group memberships for this item. Each entry carries the group label and the item's 0-based rank within that group. */
  groups?: ReceptionGroupMembership[];
  /** Display position among items with no group; `null` sorts last. Change it with the reorder endpoint. */
  ungroupedRank?: number;
  name?: StrippedStr;
  description?: StrippedStr;
  /** Whether the asset can be booked. Inactive assets keep their booking history. */
  isActive?: boolean;
  /** Custom availability hours for this asset. Null means follow the assigned location's operating_hours (requires location_id). */
  availableHours?: WorkingHours;
  /** URL of a photo of the asset. */
  photoUrl?: string;
  /** Location this asset belongs to; empty means available at all locations. */
  locationId?: string;
  customerFacingName?: StrippedStr;
}
