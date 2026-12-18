import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { scribeThrottledErrorMessageType } from '../../api/types/ScribeThrottledErrorMessageType';

export const ScribeThrottledErrorMessageType: core.serialization.Schema<
  ScribeThrottledErrorMessageType.Raw,
  ElevenLabs.ScribeThrottledErrorMessageType
> = scribeThrottledErrorMessageType;

export declare namespace ScribeThrottledErrorMessageType {
  export type Raw = 'commit_throttled';
}
