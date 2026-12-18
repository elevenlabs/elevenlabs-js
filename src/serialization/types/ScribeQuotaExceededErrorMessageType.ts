import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { scribeQuotaExceededErrorMessageType } from '../../api/types/ScribeQuotaExceededErrorMessageType';

export const ScribeQuotaExceededErrorMessageType: core.serialization.Schema<
  ScribeQuotaExceededErrorMessageType.Raw,
  ElevenLabs.ScribeQuotaExceededErrorMessageType
> = scribeQuotaExceededErrorMessageType;

export declare namespace ScribeQuotaExceededErrorMessageType {
  export type Raw = 'quota_exceeded';
}
