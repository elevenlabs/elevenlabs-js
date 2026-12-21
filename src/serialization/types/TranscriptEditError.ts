import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  transcriptEditErrorRequest,
  transcriptEditErrorResponse,
} from '../../api/types/TranscriptEditError';
import type { TranscriptEditErrorErrorType } from './TranscriptEditErrorErrorType';
import type { TranscriptEditErrorKind } from './TranscriptEditErrorKind';

export const TranscriptEditError: core.serialization.Schema<
  TranscriptEditError.Raw,
  ElevenLabs.TranscriptEditError
> = transcriptEditErrorResponse as unknown as core.serialization.Schema<
  TranscriptEditError.Raw,
  ElevenLabs.TranscriptEditError
>;

export declare namespace TranscriptEditError {
  export interface Raw {
    kind: TranscriptEditErrorKind.Raw;
    error_type: TranscriptEditErrorErrorType.Raw;
    message: string;
  }
}
