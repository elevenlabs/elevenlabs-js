import type * as ElevenLabs from '../../../../../../../../api';
import * as core from '../../../../../../../../core';
import {
  receptionUpdateTransferRuleRequestRequest,
  receptionUpdateTransferRuleRequestResponse,
} from '../../../../../../../../api/resources/reception/resources/receptionists/resources/transferRules/types/ReceptionUpdateTransferRuleRequest';
import type { PhoneNumber } from '../../../../../../../../api/types/PhoneNumber';
import type { StrippedStr } from '../../../../../../../../api/types/StrippedStr';

export const ReceptionUpdateTransferRuleRequest: core.serialization.Schema<
  ReceptionUpdateTransferRuleRequest.Raw,
  ElevenLabs.reception.receptionists.transferRules.ReceptionUpdateTransferRuleRequest
> = receptionUpdateTransferRuleRequestResponse as unknown as core.serialization.Schema<
  ReceptionUpdateTransferRuleRequest.Raw,
  ElevenLabs.reception.receptionists.transferRules.ReceptionUpdateTransferRuleRequest
>;

export declare namespace ReceptionUpdateTransferRuleRequest {
  export interface Raw {
    label: StrippedStr;
    phone_number: PhoneNumber;
    condition: StrippedStr;
    post_dial_digits?: string | null;
  }
}
