import * as core from '../../core';

export const SubtitlingUnacceptedTermsErrorMessageType = {
  UnacceptedTerms: 'unaccepted_terms',
} as const;

export type SubtitlingUnacceptedTermsErrorMessageType =
  (typeof SubtitlingUnacceptedTermsErrorMessageType)[keyof typeof SubtitlingUnacceptedTermsErrorMessageType];

export const subtitlingUnacceptedTermsErrorMessageType: core.serialization.Schema<
  any,
  SubtitlingUnacceptedTermsErrorMessageType
> = core.serialization.stringLiteral('unaccepted_terms');
