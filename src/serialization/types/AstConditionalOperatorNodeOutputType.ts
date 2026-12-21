import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { astConditionalOperatorNodeOutputType } from '../../api/types/AstConditionalOperatorNodeOutputType';

export const AstConditionalOperatorNodeOutputType: core.serialization.Schema<
  AstConditionalOperatorNodeOutputType.Raw,
  ElevenLabs.AstConditionalOperatorNodeOutputType
> = astConditionalOperatorNodeOutputType;

export declare namespace AstConditionalOperatorNodeOutputType {
  export type Raw = 'conditional_operator';
}
