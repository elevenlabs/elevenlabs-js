import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { maxCreditLimitExtension21 } from '../../api/types/MaxCreditLimitExtension21';

export const MaxCreditLimitExtension21: core.serialization.Schema<
  MaxCreditLimitExtension21.Raw,
  ElevenLabs.MaxCreditLimitExtension21
> = maxCreditLimitExtension21;

export declare namespace MaxCreditLimitExtension21 {
  export type Raw = 'unlimited';
}
