import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  astBooleanNodeOutputRequest,
  astBooleanNodeOutputResponse,
} from '../../api/types/AstBooleanNodeOutput';
import type { AstBooleanNodeOutputType } from './AstBooleanNodeOutputType';

export const AstBooleanNodeOutput: core.serialization.Schema<
  AstBooleanNodeOutput.Raw,
  ElevenLabs.AstBooleanNodeOutput
> = astBooleanNodeOutputResponse as unknown as core.serialization.Schema<
  AstBooleanNodeOutput.Raw,
  ElevenLabs.AstBooleanNodeOutput
>;

export declare namespace AstBooleanNodeOutput {
  export interface Raw {
    type: AstBooleanNodeOutputType.Raw;
    value: boolean;
  }
}
