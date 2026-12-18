import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  astllmNodeInputValueSchemaRequest,
  astllmNodeInputValueSchemaResponse,
} from '../../api/types/AstllmNodeInputValueSchema';
import type { AstllmNodeInputValueSchemaType } from './AstllmNodeInputValueSchemaType';
import type { LlmLiteralJsonSchemaProperty } from './LlmLiteralJsonSchemaProperty';

export const AstllmNodeInputValueSchema: core.serialization.Schema<
  AstllmNodeInputValueSchema.Raw,
  ElevenLabs.AstllmNodeInputValueSchema
> = astllmNodeInputValueSchemaResponse;

export declare namespace AstllmNodeInputValueSchema {
  export interface Raw {
    type?: AstllmNodeInputValueSchemaType.Raw | null;
    value_schema: LlmLiteralJsonSchemaProperty.Raw;
  }
}
