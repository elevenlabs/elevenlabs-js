import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { dubbingErrorPayloadMessageType } from '../../api/types/DubbingErrorPayloadMessageType';

export const DubbingErrorPayloadMessageType: core.serialization.Schema<
  DubbingErrorPayloadMessageType.Raw,
  ElevenLabs.DubbingErrorPayloadMessageType
> = dubbingErrorPayloadMessageType;

export declare namespace DubbingErrorPayloadMessageType {
  export type Raw = 'error';
}
