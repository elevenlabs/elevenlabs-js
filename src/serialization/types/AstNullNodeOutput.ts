import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  astNullNodeOutputRequest,
  astNullNodeOutputResponse,
} from '../../api/types/AstNullNodeOutput';
import type { AstNullNodeOutputType } from './AstNullNodeOutputType';

export const AstNullNodeOutput: core.serialization.Schema<
  AstNullNodeOutput.Raw,
  ElevenLabs.AstNullNodeOutput
> = astNullNodeOutputResponse as unknown as core.serialization.Schema<
  AstNullNodeOutput.Raw,
  ElevenLabs.AstNullNodeOutput
>;

export declare namespace AstNullNodeOutput {
  export interface Raw {
    type: AstNullNodeOutputType.Raw;
  }
}
