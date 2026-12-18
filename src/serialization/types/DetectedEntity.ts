import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { detectedEntityRequest, detectedEntityResponse } from '../../api/types/DetectedEntity';

export const DetectedEntity: core.serialization.Schema<
  DetectedEntity.Raw,
  ElevenLabs.DetectedEntity
> = detectedEntityResponse;

export declare namespace DetectedEntity {
  export interface Raw {
    text: string;
    entity_type: string;
    start_char: number;
    end_char: number;
  }
}
