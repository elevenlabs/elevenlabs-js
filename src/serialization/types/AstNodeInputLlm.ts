import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { astNodeInputLlmRequest, astNodeInputLlmResponse } from '../../api/types/AstNodeInputLlm';
import type { LlmLiteralJsonSchemaProperty } from './LlmLiteralJsonSchemaProperty';

export const AstNodeInputLlm: core.serialization.Schema<
  AstNodeInputLlm.Raw,
  ElevenLabs.AstNodeInputLlm
> = astNodeInputLlmResponse;

export declare namespace AstNodeInputLlm {
  export interface Raw {
    value_schema?: LlmLiteralJsonSchemaProperty.Raw | null;
    prompt?: string | null;
  }
}
