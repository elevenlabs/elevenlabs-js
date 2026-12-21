import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  triggeredGuardrailCommonModelGuardrailDetailsRequest,
  triggeredGuardrailCommonModelGuardrailDetailsResponse,
} from '../../api/types/TriggeredGuardrailCommonModelGuardrailDetails';
import type { GuardrailClassifierVerdict as _GuardrailClassifierVerdict } from './GuardrailClassifierVerdict';
import type { GuardrailLlmVerdict as _GuardrailLlmVerdict } from './GuardrailLlmVerdict';
import type { GuardrailUnknownVerdict as _GuardrailUnknownVerdict } from './GuardrailUnknownVerdict';

export const TriggeredGuardrailCommonModelGuardrailDetails: core.serialization.Schema<
  TriggeredGuardrailCommonModelGuardrailDetails.Raw,
  ElevenLabs.TriggeredGuardrailCommonModelGuardrailDetails
> = triggeredGuardrailCommonModelGuardrailDetailsResponse;

export declare namespace TriggeredGuardrailCommonModelGuardrailDetails {
  export type Raw =
    | TriggeredGuardrailCommonModelGuardrailDetails.Llm
    | TriggeredGuardrailCommonModelGuardrailDetails.Classifier
    | TriggeredGuardrailCommonModelGuardrailDetails.Unknown;

  export interface Llm extends _GuardrailLlmVerdict.Raw {
    type: 'llm';
  }
  export interface Classifier extends _GuardrailClassifierVerdict.Raw {
    type: 'classifier';
  }
  export interface Unknown extends _GuardrailUnknownVerdict.Raw {
    type: 'unknown';
  }
}
