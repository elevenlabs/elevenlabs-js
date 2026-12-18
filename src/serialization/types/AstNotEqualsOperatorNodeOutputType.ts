import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { astNotEqualsOperatorNodeOutputType } from '../../api/types/AstNotEqualsOperatorNodeOutputType';

export const AstNotEqualsOperatorNodeOutputType: core.serialization.Schema<
  AstNotEqualsOperatorNodeOutputType.Raw,
  ElevenLabs.AstNotEqualsOperatorNodeOutputType
> = astNotEqualsOperatorNodeOutputType;

export declare namespace AstNotEqualsOperatorNodeOutputType {
  export type Raw = 'neq_operator';
}
