import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { astLessThanOperatorNodeOutputType } from '../../api/types/AstLessThanOperatorNodeOutputType';

export const AstLessThanOperatorNodeOutputType: core.serialization.Schema<
  AstLessThanOperatorNodeOutputType.Raw,
  ElevenLabs.AstLessThanOperatorNodeOutputType
> = astLessThanOperatorNodeOutputType;

export declare namespace AstLessThanOperatorNodeOutputType {
  export type Raw = 'lt_operator';
}
