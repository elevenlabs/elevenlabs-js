import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { astGreaterThanOperatorNodeOutputType } from '../../api/types/AstGreaterThanOperatorNodeOutputType';

export const AstGreaterThanOperatorNodeOutputType: core.serialization.Schema<
  AstGreaterThanOperatorNodeOutputType.Raw,
  ElevenLabs.AstGreaterThanOperatorNodeOutputType
> = astGreaterThanOperatorNodeOutputType;

export declare namespace AstGreaterThanOperatorNodeOutputType {
  export type Raw = 'gt_operator';
}
