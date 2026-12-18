import type * as ElevenLabs from '../../../../../../../../api';
import * as core from '../../../../../../../../core';
import {
  receptionCreateTransferRuleRequestRequest,
  receptionCreateTransferRuleRequestResponse,
} from '../../../../../../../../api/resources/reception/resources/receptionists/resources/transferRules/types/ReceptionCreateTransferRuleRequest';
import type { PhoneNumber } from '../../../../../../../../api/types/PhoneNumber';
import type { StrippedStr } from '../../../../../../../../api/types/StrippedStr';

export const ReceptionCreateTransferRuleRequest: core.serialization.Schema<
  ReceptionCreateTransferRuleRequest.Raw,
  ElevenLabs.reception.receptionists.transferRules.ReceptionCreateTransferRuleRequest
> = receptionCreateTransferRuleRequestResponse as unknown as core.serialization.Schema<
  ReceptionCreateTransferRuleRequest.Raw,
  ElevenLabs.reception.receptionists.transferRules.ReceptionCreateTransferRuleRequest
>;

export declare namespace ReceptionCreateTransferRuleRequest {
  export interface Raw {
    label: StrippedStr;
    phone_number: PhoneNumber;
    condition: StrippedStr;
    post_dial_digits?: string | null;
  }
}
