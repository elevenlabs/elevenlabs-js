import { StrippedStr } from '../../../../../../types/StrippedStr';
import { WorkingHours, workingHours } from '../../../../../../types/WorkingHours';

export interface ReceptionLocationRequestPatch {
  /** The customer workspace a reseller's API key acts on. */
  xiWorkspaceId: string;
  name?: StrippedStr;
  address?: StrippedStr;
  notes?: StrippedStr;
  /** Per-location operating hours. On create, omit to have the server prefill from the most recently added active location. */
  operatingHours?: WorkingHours;
  customerFacingName?: StrippedStr;
  /** Maximum number of appointments that may overlap at this location at a single instant. Only enforced while the booking page setting concurrent_limit_enabled is on. */
  maxConcurrentAppointments?: number;
  /** Whether the location is active. Inactive locations take no bookings. */
  isActive?: boolean;
}
