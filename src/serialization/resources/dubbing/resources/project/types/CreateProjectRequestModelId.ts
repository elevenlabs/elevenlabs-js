import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  createProjectRequestModelIdRequest,
  createProjectRequestModelIdResponse,
} from '../../../../../../api/resources/dubbing/resources/project/types/CreateProjectRequestModelId';
import type { ModelId1 } from './ModelId1';

export const CreateProjectRequestModelId: core.serialization.Schema<
  CreateProjectRequestModelId.Raw,
  ElevenLabs.dubbing.project.CreateProjectRequestModelId
> = createProjectRequestModelIdResponse;

export declare namespace CreateProjectRequestModelId {
  export type Raw = ModelId1.Raw | string;
}
