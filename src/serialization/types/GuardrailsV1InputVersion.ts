import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { guardrailsV1InputVersion } from '../../api/types/GuardrailsV1InputVersion';

export const GuardrailsV1InputVersion: core.serialization.Schema<
  GuardrailsV1InputVersion.Raw,
  ElevenLabs.GuardrailsV1InputVersion
> = guardrailsV1InputVersion;

export declare namespace GuardrailsV1InputVersion {
  export type Raw = '1';
}
