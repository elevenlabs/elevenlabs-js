import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { astAdditionOperatorNodeOutputType } from '../../api/types/AstAdditionOperatorNodeOutputType';

export const AstAdditionOperatorNodeOutputType: core.serialization.Schema<
  AstAdditionOperatorNodeOutputType.Raw,
  ElevenLabs.AstAdditionOperatorNodeOutputType
> = astAdditionOperatorNodeOutputType;

export declare namespace AstAdditionOperatorNodeOutputType {
  export type Raw = 'add_operator';
}
