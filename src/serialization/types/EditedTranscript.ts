import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  editedTranscriptRequest,
  editedTranscriptResponse,
} from '../../api/types/EditedTranscript';

export const EditedTranscript: core.serialization.Schema<
  EditedTranscript.Raw,
  ElevenLabs.EditedTranscript
> = editedTranscriptResponse;

export declare namespace EditedTranscript {
  export interface Raw {
    message_type?: string | null;
    channel_index?: number | null;
    text: string;
    edited_text: string;
  }
}
