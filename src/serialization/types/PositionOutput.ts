import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { positionOutputRequest, positionOutputResponse } from '../../api/types/PositionOutput';

export const PositionOutput: core.serialization.Schema<
  PositionOutput.Raw,
  ElevenLabs.PositionOutput
> = positionOutputResponse;

export declare namespace PositionOutput {
  export interface Raw {
    x: number;
    y: number;
  }
}
