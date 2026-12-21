import * as core from '../../../../../../core';
import { ModelId1, modelId1 } from './ModelId1';

/**
 * Dubbing model (`dubbing_v1`, `dubbing_v2` or `dubbing_v2.5`) every language target of this project is dubbed with. Defaults to `dubbing_v2.5`. Fixed at create time — the source is prepared for this model, so neither the project nor an individual target can change it later.
 */
export type CreateProjectRequestModelId = ModelId1 | string;

export const createProjectRequestModelId: core.serialization.Schema<
  any,
  CreateProjectRequestModelId
> = core.serialization.undiscriminatedUnion([
  core.serialization.lazy(() => modelId1),
  core.serialization.string(),
]);
export const createProjectRequestModelIdResponse = createProjectRequestModelId;
export const createProjectRequestModelIdRequest = createProjectRequestModelId;
