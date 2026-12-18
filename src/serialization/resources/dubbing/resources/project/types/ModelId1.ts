import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import { modelId1 } from '../../../../../../api/resources/dubbing/resources/project/types/ModelId1';

export const ModelId1: core.serialization.Schema<
  ModelId1.Raw,
  ElevenLabs.dubbing.project.ModelId1
> = modelId1;

export declare namespace ModelId1 {
  export type Raw = 'dubbing_v1' | 'dubbing_v2' | 'dubbing_v2.5';
}
