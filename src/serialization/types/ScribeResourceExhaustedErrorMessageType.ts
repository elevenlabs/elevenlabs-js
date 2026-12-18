import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { scribeResourceExhaustedErrorMessageType } from '../../api/types/ScribeResourceExhaustedErrorMessageType';

export const ScribeResourceExhaustedErrorMessageType: core.serialization.Schema<
  ScribeResourceExhaustedErrorMessageType.Raw,
  ElevenLabs.ScribeResourceExhaustedErrorMessageType
> = scribeResourceExhaustedErrorMessageType;

export declare namespace ScribeResourceExhaustedErrorMessageType {
  export type Raw = 'resource_exhausted';
}
