import * as core from '../../core';

export const TranslateUnacceptedTermsErrorMessageType = {
  UnacceptedTerms: 'unaccepted_terms',
} as const;

export type TranslateUnacceptedTermsErrorMessageType =
  (typeof TranslateUnacceptedTermsErrorMessageType)[keyof typeof TranslateUnacceptedTermsErrorMessageType];

export const translateUnacceptedTermsErrorMessageType: core.serialization.Schema<
  any,
  TranslateUnacceptedTermsErrorMessageType
> = core.serialization.stringLiteral('unaccepted_terms');
