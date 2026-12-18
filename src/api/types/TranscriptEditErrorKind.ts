import * as core from '../../core';

export const TranscriptEditErrorKind = {
  Error: 'error',
} as const;

export type TranscriptEditErrorKind =
  (typeof TranscriptEditErrorKind)[keyof typeof TranscriptEditErrorKind];

export const transcriptEditErrorKind: core.serialization.Schema<any, TranscriptEditErrorKind> =
  core.serialization.stringLiteral('error');
