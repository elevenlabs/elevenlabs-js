import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { lipsyncOutputsRequest, lipsyncOutputsResponse } from '../../api/types/LipsyncOutputs';

export const LipsyncOutputs: core.serialization.Schema<
  LipsyncOutputs.Raw,
  ElevenLabs.LipsyncOutputs
> = lipsyncOutputsResponse;

export declare namespace LipsyncOutputs {
  export interface Raw {
    synced_video?: string | null;
  }
}
