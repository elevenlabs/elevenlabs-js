import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  astStringNodeOutputRequest,
  astStringNodeOutputResponse,
} from '../../api/types/AstStringNodeOutput';
import type { AstStringNodeOutputType } from './AstStringNodeOutputType';

export const AstStringNodeOutput: core.serialization.Schema<
  AstStringNodeOutput.Raw,
  ElevenLabs.AstStringNodeOutput
> = astStringNodeOutputResponse as unknown as core.serialization.Schema<
  AstStringNodeOutput.Raw,
  ElevenLabs.AstStringNodeOutput
>;

export declare namespace AstStringNodeOutput {
  export interface Raw {
    type: AstStringNodeOutputType.Raw;
    value: string;
  }
}
