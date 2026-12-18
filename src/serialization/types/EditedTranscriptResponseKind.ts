import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { editedTranscriptResponseKind } from '../../api/types/EditedTranscriptResponseKind';

export const EditedTranscriptResponseKind: core.serialization.Schema<
  EditedTranscriptResponseKind.Raw,
  ElevenLabs.EditedTranscriptResponseKind
> = editedTranscriptResponseKind;

export declare namespace EditedTranscriptResponseKind {
  export type Raw = 'transcript';
}
