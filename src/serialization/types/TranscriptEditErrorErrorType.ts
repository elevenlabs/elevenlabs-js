import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { transcriptEditErrorErrorType } from '../../api/types/TranscriptEditErrorErrorType';

export const TranscriptEditErrorErrorType: core.serialization.Schema<
  TranscriptEditErrorErrorType.Raw,
  ElevenLabs.TranscriptEditErrorErrorType
> = transcriptEditErrorErrorType;

export declare namespace TranscriptEditErrorErrorType {
  export type Raw = 'edit_failed';
}
