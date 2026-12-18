import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  astllmNodeOutputRequest,
  astllmNodeOutputResponse,
} from '../../api/types/AstllmNodeOutput';
import type { AstllmNodeOutputType } from './AstllmNodeOutputType';
import type { LlmLiteralJsonSchemaProperty } from './LlmLiteralJsonSchemaProperty';

export const AstllmNodeOutput: core.serialization.Schema<
  AstllmNodeOutput.Raw,
  ElevenLabs.AstllmNodeOutput
> = astllmNodeOutputResponse as unknown as core.serialization.Schema<
  AstllmNodeOutput.Raw,
  ElevenLabs.AstllmNodeOutput
>;

export declare namespace AstllmNodeOutput {
  export interface Raw {
    type: AstllmNodeOutputType.Raw;
    value_schema: LlmLiteralJsonSchemaProperty.Raw;
    prompt: string;
  }
}
