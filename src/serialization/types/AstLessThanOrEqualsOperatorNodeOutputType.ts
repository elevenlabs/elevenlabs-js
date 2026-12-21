import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { astLessThanOrEqualsOperatorNodeOutputType } from '../../api/types/AstLessThanOrEqualsOperatorNodeOutputType';

export const AstLessThanOrEqualsOperatorNodeOutputType: core.serialization.Schema<
  AstLessThanOrEqualsOperatorNodeOutputType.Raw,
  ElevenLabs.AstLessThanOrEqualsOperatorNodeOutputType
> = astLessThanOrEqualsOperatorNodeOutputType;

export declare namespace AstLessThanOrEqualsOperatorNodeOutputType {
  export type Raw = 'lte_operator';
}
