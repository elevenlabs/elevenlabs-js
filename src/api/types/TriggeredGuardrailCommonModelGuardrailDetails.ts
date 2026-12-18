import * as core from '../../core';
import {
  GuardrailLlmVerdict as _GuardrailLlmVerdict,
  guardrailLlmVerdict,
} from './GuardrailLlmVerdict';
import {
  GuardrailClassifierVerdict as _GuardrailClassifierVerdict,
  guardrailClassifierVerdict,
} from './GuardrailClassifierVerdict';
import {
  GuardrailUnknownVerdict as _GuardrailUnknownVerdict,
  guardrailUnknownVerdict,
} from './GuardrailUnknownVerdict';

export type TriggeredGuardrailCommonModelGuardrailDetails =
  | TriggeredGuardrailCommonModelGuardrailDetails.Llm
  | TriggeredGuardrailCommonModelGuardrailDetails.Classifier
  | TriggeredGuardrailCommonModelGuardrailDetails.Unknown;

export namespace TriggeredGuardrailCommonModelGuardrailDetails {
  export interface Llm extends _GuardrailLlmVerdict {
    type: 'llm';
  }
  export interface Classifier extends _GuardrailClassifierVerdict {
    type: 'classifier';
  }
  export interface Unknown extends _GuardrailUnknownVerdict {
    type: 'unknown';
  }
}

export const triggeredGuardrailCommonModelGuardrailDetails: core.serialization.Schema<
  any,
  TriggeredGuardrailCommonModelGuardrailDetails
> = core.serialization.union(core.serialization.discriminant('type', 'type'), {
  llm: core.serialization.lazyObject(
    () => guardrailLlmVerdict as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  classifier: core.serialization.lazyObject(
    () => guardrailClassifierVerdict as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  unknown: core.serialization.lazyObject(
    () => guardrailUnknownVerdict as unknown as core.serialization.ObjectSchema<any, any>,
  ),
});
export const triggeredGuardrailCommonModelGuardrailDetailsResponse =
  triggeredGuardrailCommonModelGuardrailDetails;
export const triggeredGuardrailCommonModelGuardrailDetailsRequest =
  triggeredGuardrailCommonModelGuardrailDetails;
