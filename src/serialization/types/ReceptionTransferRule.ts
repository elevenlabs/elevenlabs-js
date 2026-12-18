import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  receptionTransferRuleRequest,
  receptionTransferRuleResponse,
} from '../../api/types/ReceptionTransferRule';
import type { PhoneNumber } from '../../api/types/PhoneNumber';
import type { StrippedStr } from '../../api/types/StrippedStr';
import type { UnixTimestamp } from '../../api/types/UnixTimestamp';

export const ReceptionTransferRule: core.serialization.Schema<
  ReceptionTransferRule.Raw,
  ElevenLabs.ReceptionTransferRule
> = receptionTransferRuleResponse;

export declare namespace ReceptionTransferRule {
  export interface Raw {
    label: StrippedStr;
    phone_number: PhoneNumber;
    condition: StrippedStr;
    post_dial_digits?: string | null;
    id?: string | null;
    created_at_unix?: UnixTimestamp | null;
    updated_at_unix?: UnixTimestamp | null;
  }
}
