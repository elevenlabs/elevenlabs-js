import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { astOrOperatorNodeOutputType } from '../../api/types/AstOrOperatorNodeOutputType';

export const AstOrOperatorNodeOutputType: core.serialization.Schema<
  AstOrOperatorNodeOutputType.Raw,
  ElevenLabs.AstOrOperatorNodeOutputType
> = astOrOperatorNodeOutputType;

export declare namespace AstOrOperatorNodeOutputType {
  export type Raw = 'or_operator';
}
