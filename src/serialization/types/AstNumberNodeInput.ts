import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  astNumberNodeInputRequest,
  astNumberNodeInputResponse,
} from '../../api/types/AstNumberNodeInput';
import type { AstNumberNodeInputValue } from './AstNumberNodeInputValue';

export const AstNumberNodeInput: core.serialization.Schema<
  AstNumberNodeInput.Raw,
  ElevenLabs.AstNumberNodeInput
> = astNumberNodeInputResponse;

export declare namespace AstNumberNodeInput {
  export interface Raw {
    value: AstNumberNodeInputValue.Raw;
  }
}
