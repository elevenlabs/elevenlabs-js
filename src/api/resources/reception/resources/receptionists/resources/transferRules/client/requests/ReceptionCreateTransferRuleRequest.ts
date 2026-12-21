import { StrippedStr } from '../../../../../../../../types/StrippedStr';
import { PhoneNumber } from '../../../../../../../../types/PhoneNumber';

export interface ReceptionCreateTransferRuleRequest {
  /** The customer workspace a reseller's API key acts on. */
  xiWorkspaceId: string;
  label: StrippedStr;
  phoneNumber: PhoneNumber;
  condition: StrippedStr;
  /** DTMF digits automatically played after the transfer destination picks up (e.g. '1' to answer a 'press 1 to accept' screen, or 'www1234' to key an extension after a pause). Valid characters are 0-9, *, #, w (0.5s pause) and W (1s pause). Twilio transfers only. */
  postDialDigits?: string;
}
