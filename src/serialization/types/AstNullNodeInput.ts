import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  astNullNodeInputRequest,
  astNullNodeInputResponse,
} from '../../api/types/AstNullNodeInput';

export const AstNullNodeInput: core.serialization.Schema<
  AstNullNodeInput.Raw,
  ElevenLabs.AstNullNodeInput
> = astNullNodeInputResponse;

export declare namespace AstNullNodeInput {
  export interface Raw {}
}
