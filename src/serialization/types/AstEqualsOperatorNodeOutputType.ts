import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { astEqualsOperatorNodeOutputType } from '../../api/types/AstEqualsOperatorNodeOutputType';

export const AstEqualsOperatorNodeOutputType: core.serialization.Schema<
  AstEqualsOperatorNodeOutputType.Raw,
  ElevenLabs.AstEqualsOperatorNodeOutputType
> = astEqualsOperatorNodeOutputType;

export declare namespace AstEqualsOperatorNodeOutputType {
  export type Raw = 'eq_operator';
}
