import {
  ApplicationNumberType,
  applicationNumberType,
} from '../../../../../../types/ApplicationNumberType';

export interface CreatePhoneAssignmentRequest {
  /** The customer workspace a reseller's API key acts on. */
  xiWorkspaceId: string;
  /** The receptionist that answers calls to the number. */
  customerFacingAgentId: string;
  /** Preferred area codes, e.g. `["415", "628"]`. In the US and Canada, codes outside the business's country are ignored, and any number is given when none of these is available. For a local number in a country that requires paperwork, give the code as dialed in that country, e.g. `["020"]` for London, and only a number in one of the first five of these areas is issued. Ignored where a local number has to be in the business address's own area, or where numbers have no area. */
  areaCodes?: string[];
  /** Local or mobile, in a country that requires paperwork before a number takes calls. Leave unset to try mobile first. Ignored in the US and Canada. */
  numberType?: ApplicationNumberType;
  /** Client-generated key that makes a retry safe. The same key and body within 24 hours returns the first result without running again. While that first request is still running, a retry gets 409 `idempotency_key_in_progress`; a different body with the same key gets 400 `idempotency_key_reused`. A request that fails is not saved, so it can be retried with the same key. */
  idempotencyKey?: string;
}
