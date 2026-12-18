import * as core from '../../core';

export const TranscriptEditErrorErrorType = {
  EditFailed: 'edit_failed',
} as const;

export type TranscriptEditErrorErrorType =
  (typeof TranscriptEditErrorErrorType)[keyof typeof TranscriptEditErrorErrorType];

export const transcriptEditErrorErrorType: core.serialization.Schema<
  any,
  TranscriptEditErrorErrorType
> = core.serialization.stringLiteral('edit_failed');
