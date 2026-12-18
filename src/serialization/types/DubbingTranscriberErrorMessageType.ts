import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { dubbingTranscriberErrorMessageType } from '../../api/types/DubbingTranscriberErrorMessageType';

export const DubbingTranscriberErrorMessageType: core.serialization.Schema<
  DubbingTranscriberErrorMessageType.Raw,
  ElevenLabs.DubbingTranscriberErrorMessageType
> = dubbingTranscriberErrorMessageType;

export declare namespace DubbingTranscriberErrorMessageType {
  export type Raw = 'transcriber_error';
}
