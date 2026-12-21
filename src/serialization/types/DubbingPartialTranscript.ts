import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  dubbingPartialTranscriptRequest,
  dubbingPartialTranscriptResponse,
} from '../../api/types/DubbingPartialTranscript';
import type { DubbingPartialTranscriptMessageType } from './DubbingPartialTranscriptMessageType';

export const DubbingPartialTranscript: core.serialization.Schema<
  DubbingPartialTranscript.Raw,
  ElevenLabs.DubbingPartialTranscript
> = dubbingPartialTranscriptResponse as unknown as core.serialization.Schema<
  DubbingPartialTranscript.Raw,
  ElevenLabs.DubbingPartialTranscript
>;

export declare namespace DubbingPartialTranscript {
  export interface Raw {
    message_type: DubbingPartialTranscriptMessageType.Raw;
    text: string;
  }
}
