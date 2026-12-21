import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  astOrOperatorNodeInputRequest,
  astOrOperatorNodeInputResponse,
} from '../../api/types/AstOrOperatorNodeInput';
import type { AstNodeInput } from './AstNodeInput';

export const AstOrOperatorNodeInput: core.serialization.Schema<
  AstOrOperatorNodeInput.Raw,
  ElevenLabs.AstOrOperatorNodeInput
> = astOrOperatorNodeInputResponse;

export declare namespace AstOrOperatorNodeInput {
  export interface Raw {
    children: AstNodeInput.Raw[];
  }
}
