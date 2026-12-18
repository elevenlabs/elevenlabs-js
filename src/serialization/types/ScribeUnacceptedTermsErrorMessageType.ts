import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { scribeUnacceptedTermsErrorMessageType } from '../../api/types/ScribeUnacceptedTermsErrorMessageType';

export const ScribeUnacceptedTermsErrorMessageType: core.serialization.Schema<
  ScribeUnacceptedTermsErrorMessageType.Raw,
  ElevenLabs.ScribeUnacceptedTermsErrorMessageType
> = scribeUnacceptedTermsErrorMessageType;

export declare namespace ScribeUnacceptedTermsErrorMessageType {
  export type Raw = 'unaccepted_terms';
}
