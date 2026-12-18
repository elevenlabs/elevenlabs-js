import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { astSubtractionOperatorNodeOutputType } from '../../api/types/AstSubtractionOperatorNodeOutputType';

export const AstSubtractionOperatorNodeOutputType: core.serialization.Schema<
  AstSubtractionOperatorNodeOutputType.Raw,
  ElevenLabs.AstSubtractionOperatorNodeOutputType
> = astSubtractionOperatorNodeOutputType;

export declare namespace AstSubtractionOperatorNodeOutputType {
  export type Raw = 'sub_operator';
}
