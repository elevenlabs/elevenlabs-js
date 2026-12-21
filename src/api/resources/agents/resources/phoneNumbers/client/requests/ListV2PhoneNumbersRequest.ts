import { TelephonyProvider, telephonyProvider } from '../../../../../../types/TelephonyProvider';
import { PhoneNumberSortBy, phoneNumberSortBy } from '../../../../../../types/PhoneNumberSortBy';
import { SortDirection, sortDirection } from '../../../../../../types/SortDirection';

export interface ListV2PhoneNumbersRequest {
  /** Number of phone numbers per page */
  pageSize?: number;
  /** Filter by phone number ID, label, or phone number. A phone number ID must match exactly; label and phone number matching is a case-insensitive substring. */
  search?: string;
  /** Filter by label. Matching is a case-insensitive substring. */
  label?: string;
  /** Filter by phone number */
  phoneNumber?: string;
  /** Filter by telephony provider */
  provider?: TelephonyProvider;
  /** Filter by whether the phone number can place outbound calls */
  supportsOutbound?: boolean;
  /** Filter by assigned agent ID */
  agentId?: string;
  /** Filter by assigned branch ID */
  branchId?: string;
  /** The field to sort the results by */
  sortBy?: PhoneNumberSortBy;
  /** The direction to sort the results */
  sortDirection?: SortDirection;
  /** Used for fetching next page. Cursor is returned in the response. */
  cursor?: string;
}
