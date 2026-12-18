import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  astNumberNodeOutputRequest,
  astNumberNodeOutputResponse,
} from '../../api/types/AstNumberNodeOutput';
import type { AstNumberNodeOutputType } from './AstNumberNodeOutputType';
import type { AstNumberNodeOutputValue } from './AstNumberNodeOutputValue';

export const AstNumberNodeOutput: core.serialization.Schema<
  AstNumberNodeOutput.Raw,
  ElevenLabs.AstNumberNodeOutput
> = astNumberNodeOutputResponse as unknown as core.serialization.Schema<
  AstNumberNodeOutput.Raw,
  ElevenLabs.AstNumberNodeOutput
>;

export declare namespace AstNumberNodeOutput {
  export interface Raw {
    type: AstNumberNodeOutputType.Raw;
    value: AstNumberNodeOutputValue.Raw;
  }
}
