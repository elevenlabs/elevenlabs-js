import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { scribeInvalidRequestErrorMessageType } from '../../api/types/ScribeInvalidRequestErrorMessageType';

export const ScribeInvalidRequestErrorMessageType: core.serialization.Schema<
  ScribeInvalidRequestErrorMessageType.Raw,
  ElevenLabs.ScribeInvalidRequestErrorMessageType
> = scribeInvalidRequestErrorMessageType;

export declare namespace ScribeInvalidRequestErrorMessageType {
  export type Raw = 'invalid_request';
}
