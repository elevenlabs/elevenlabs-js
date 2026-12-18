import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  editedTranscriptResponseRequest,
  editedTranscriptResponseResponse,
} from '../../api/types/EditedTranscriptResponse';
import type { EditedTranscriptResponseKind } from './EditedTranscriptResponseKind';

export const EditedTranscriptResponse: core.serialization.Schema<
  EditedTranscriptResponse.Raw,
  ElevenLabs.EditedTranscriptResponse
> = editedTranscriptResponseResponse as unknown as core.serialization.Schema<
  EditedTranscriptResponse.Raw,
  ElevenLabs.EditedTranscriptResponse
>;

export declare namespace EditedTranscriptResponse {
  export interface Raw {
    kind: EditedTranscriptResponseKind.Raw;
    text: string;
    edited_text?: string | null;
  }
}
