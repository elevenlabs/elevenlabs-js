import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { scribeTranscriberErrorMessageType } from '../../api/types/ScribeTranscriberErrorMessageType';

export const ScribeTranscriberErrorMessageType: core.serialization.Schema<
  ScribeTranscriberErrorMessageType.Raw,
  ElevenLabs.ScribeTranscriberErrorMessageType
> = scribeTranscriberErrorMessageType;

export declare namespace ScribeTranscriberErrorMessageType {
  export type Raw = 'transcriber_error';
}
