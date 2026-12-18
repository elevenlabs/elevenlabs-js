import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { translateEndOfStreamMessageType } from '../../api/types/TranslateEndOfStreamMessageType';

export const TranslateEndOfStreamMessageType: core.serialization.Schema<
  TranslateEndOfStreamMessageType.Raw,
  ElevenLabs.TranslateEndOfStreamMessageType
> = translateEndOfStreamMessageType;

export declare namespace TranslateEndOfStreamMessageType {
  export type Raw = 'end_of_stream';
}
