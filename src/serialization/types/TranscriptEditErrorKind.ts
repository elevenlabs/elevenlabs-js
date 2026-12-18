import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { transcriptEditErrorKind } from '../../api/types/TranscriptEditErrorKind';

export const TranscriptEditErrorKind: core.serialization.Schema<
  TranscriptEditErrorKind.Raw,
  ElevenLabs.TranscriptEditErrorKind
> = transcriptEditErrorKind;

export declare namespace TranscriptEditErrorKind {
  export type Raw = 'error';
}
