import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { maxCreditLimitExtension22 } from '../../api/types/MaxCreditLimitExtension22';

export const MaxCreditLimitExtension22: core.serialization.Schema<
  MaxCreditLimitExtension22.Raw,
  ElevenLabs.MaxCreditLimitExtension22
> = maxCreditLimitExtension22;

export declare namespace MaxCreditLimitExtension22 {
  export type Raw = 'unlimited';
}
