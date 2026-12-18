import { TelephonyProvider, telephonyProvider } from '../../../../../../types/TelephonyProvider';

export interface ListPhoneNumbersRequest {
  /** Filter by telephony provider */
  provider?: TelephonyProvider;
  /** Filter by assigned agent ID */
  agentId?: string;
  /** Filter by assigned branch ID */
  branchId?: string;
}
