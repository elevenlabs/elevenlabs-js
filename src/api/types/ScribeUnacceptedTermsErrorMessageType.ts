import * as core from '../../core';

export const ScribeUnacceptedTermsErrorMessageType = {
  UnacceptedTerms: 'unaccepted_terms',
} as const;

export type ScribeUnacceptedTermsErrorMessageType =
  (typeof ScribeUnacceptedTermsErrorMessageType)[keyof typeof ScribeUnacceptedTermsErrorMessageType];

export const scribeUnacceptedTermsErrorMessageType: core.serialization.Schema<
  any,
  ScribeUnacceptedTermsErrorMessageType
> = core.serialization.stringLiteral('unaccepted_terms');
