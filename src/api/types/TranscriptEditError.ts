import * as core from '../../core';
import { TranscriptEditErrorKind, transcriptEditErrorKind } from './TranscriptEditErrorKind';
import {
  TranscriptEditErrorErrorType,
  transcriptEditErrorErrorType,
} from './TranscriptEditErrorErrorType';

/**
 * An error returned in place of an edited transcript when the edit could not be produced.
 */
export interface TranscriptEditError {
  kind: 'error';
  /** edit_failed: the edit could not be produced. */
  errorType: TranscriptEditErrorErrorType;
  /** A short, user-facing explanation of the failure. */
  message: string;
}
/**
 * zurg schema for the TranscriptEditError model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const transcriptEditError: core.serialization.Schema<any, TranscriptEditError> =
  core.serialization.object({
    errorType: core.serialization.property(
      'error_type',
      core.serialization.lazy(() => transcriptEditErrorErrorType),
    ),
    message: core.serialization.string(),
  }) as unknown as core.serialization.Schema<any, TranscriptEditError>;
export const transcriptEditErrorResponse = transcriptEditError;
export const transcriptEditErrorRequest = transcriptEditError;
