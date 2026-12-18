import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { astGreaterThanOrEqualsOperatorNodeOutputType } from '../../api/types/AstGreaterThanOrEqualsOperatorNodeOutputType';

export const AstGreaterThanOrEqualsOperatorNodeOutputType: core.serialization.Schema<
  AstGreaterThanOrEqualsOperatorNodeOutputType.Raw,
  ElevenLabs.AstGreaterThanOrEqualsOperatorNodeOutputType
> = astGreaterThanOrEqualsOperatorNodeOutputType;

export declare namespace AstGreaterThanOrEqualsOperatorNodeOutputType {
  export type Raw = 'gte_operator';
}
