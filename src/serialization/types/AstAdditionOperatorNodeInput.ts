import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  astAdditionOperatorNodeInputRequest,
  astAdditionOperatorNodeInputResponse,
} from '../../api/types/AstAdditionOperatorNodeInput';
import type { AstNodeInput } from './AstNodeInput';

export const AstAdditionOperatorNodeInput: core.serialization.Schema<
  AstAdditionOperatorNodeInput.Raw,
  ElevenLabs.AstAdditionOperatorNodeInput
> = astAdditionOperatorNodeInputResponse;

export declare namespace AstAdditionOperatorNodeInput {
  export interface Raw {
    left: AstNodeInput.Raw;
    right: AstNodeInput.Raw;
  }
}
