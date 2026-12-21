import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { astDivisionOperatorNodeOutputType } from '../../api/types/AstDivisionOperatorNodeOutputType';

export const AstDivisionOperatorNodeOutputType: core.serialization.Schema<
  AstDivisionOperatorNodeOutputType.Raw,
  ElevenLabs.AstDivisionOperatorNodeOutputType
> = astDivisionOperatorNodeOutputType;

export declare namespace AstDivisionOperatorNodeOutputType {
  export type Raw = 'div_operator';
}
