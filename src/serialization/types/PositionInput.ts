import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { positionInputRequest, positionInputResponse } from '../../api/types/PositionInput';

export const PositionInput: core.serialization.Schema<PositionInput.Raw, ElevenLabs.PositionInput> =
  positionInputResponse;

export declare namespace PositionInput {
  export interface Raw {
    x?: number | null;
    y?: number | null;
  }
}
