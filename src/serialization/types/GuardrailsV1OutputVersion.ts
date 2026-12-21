import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { guardrailsV1OutputVersion } from '../../api/types/GuardrailsV1OutputVersion';

export const GuardrailsV1OutputVersion: core.serialization.Schema<
  GuardrailsV1OutputVersion.Raw,
  ElevenLabs.GuardrailsV1OutputVersion
> = guardrailsV1OutputVersion;

export declare namespace GuardrailsV1OutputVersion {
  export type Raw = '1';
}
