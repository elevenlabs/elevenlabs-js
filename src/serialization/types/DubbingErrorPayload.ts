import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  dubbingErrorPayloadRequest,
  dubbingErrorPayloadResponse,
} from '../../api/types/DubbingErrorPayload';
import type { DubbingErrorPayloadMessageType } from './DubbingErrorPayloadMessageType';

export const DubbingErrorPayload: core.serialization.Schema<
  DubbingErrorPayload.Raw,
  ElevenLabs.DubbingErrorPayload
> = dubbingErrorPayloadResponse as unknown as core.serialization.Schema<
  DubbingErrorPayload.Raw,
  ElevenLabs.DubbingErrorPayload
>;

export declare namespace DubbingErrorPayload {
  export interface Raw {
    message_type: DubbingErrorPayloadMessageType.Raw;
    error: string;
  }
}
