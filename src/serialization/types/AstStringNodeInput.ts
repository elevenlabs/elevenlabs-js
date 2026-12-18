import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  astStringNodeInputRequest,
  astStringNodeInputResponse,
} from '../../api/types/AstStringNodeInput';

export const AstStringNodeInput: core.serialization.Schema<
  AstStringNodeInput.Raw,
  ElevenLabs.AstStringNodeInput
> = astStringNodeInputResponse;

export declare namespace AstStringNodeInput {
  export interface Raw {
    value: string;
  }
}
