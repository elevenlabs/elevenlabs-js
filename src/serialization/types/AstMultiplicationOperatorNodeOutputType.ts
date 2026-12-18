import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { astMultiplicationOperatorNodeOutputType } from '../../api/types/AstMultiplicationOperatorNodeOutputType';

export const AstMultiplicationOperatorNodeOutputType: core.serialization.Schema<
  AstMultiplicationOperatorNodeOutputType.Raw,
  ElevenLabs.AstMultiplicationOperatorNodeOutputType
> = astMultiplicationOperatorNodeOutputType;

export declare namespace AstMultiplicationOperatorNodeOutputType {
  export type Raw = 'mul_operator';
}
