import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  featureStatusCommonModelRequest,
  featureStatusCommonModelResponse,
} from '../../api/types/FeatureStatusCommonModel';

export const FeatureStatusCommonModel: core.serialization.Schema<
  FeatureStatusCommonModel.Raw,
  ElevenLabs.FeatureStatusCommonModel
> = featureStatusCommonModelResponse;

export declare namespace FeatureStatusCommonModel {
  export interface Raw {
    enabled?: boolean | null;
    used?: boolean | null;
  }
}
