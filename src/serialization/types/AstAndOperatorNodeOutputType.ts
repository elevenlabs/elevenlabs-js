import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { astAndOperatorNodeOutputType } from '../../api/types/AstAndOperatorNodeOutputType';

export const AstAndOperatorNodeOutputType: core.serialization.Schema<
  AstAndOperatorNodeOutputType.Raw,
  ElevenLabs.AstAndOperatorNodeOutputType
> = astAndOperatorNodeOutputType;

export declare namespace AstAndOperatorNodeOutputType {
  export type Raw = 'and_operator';
}
