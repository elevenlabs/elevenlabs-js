import * as core from '../../../../../../core';
import {
  UpdateResponseUnitTestRequest as _UpdateResponseUnitTestRequest,
  updateResponseUnitTestRequest,
} from '../../../../../types/UpdateResponseUnitTestRequest';
import {
  UpdateToolCallUnitTestRequest as _UpdateToolCallUnitTestRequest,
  updateToolCallUnitTestRequest,
} from '../../../../../types/UpdateToolCallUnitTestRequest';
import {
  UpdateSimulationTestRequest as _UpdateSimulationTestRequest,
  updateSimulationTestRequest,
} from '../../../../../types/UpdateSimulationTestRequest';

/**
 * Agent test to update
 */
export type UpdateTestsRequestBody =
  | UpdateTestsRequestBody.Llm
  | UpdateTestsRequestBody.Tool
  | UpdateTestsRequestBody.Simulation;

export namespace UpdateTestsRequestBody {
  export interface Llm extends _UpdateResponseUnitTestRequest {
    type: 'llm';
  }
  export interface Tool extends _UpdateToolCallUnitTestRequest {
    type: 'tool';
  }
  export interface Simulation extends _UpdateSimulationTestRequest {
    type: 'simulation';
  }
}

export const updateTestsRequestBody: core.serialization.Schema<any, UpdateTestsRequestBody> =
  core.serialization.union(core.serialization.discriminant('type', 'type'), {
    llm: core.serialization.lazyObject(
      () => updateResponseUnitTestRequest as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    tool: core.serialization.lazyObject(
      () => updateToolCallUnitTestRequest as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    simulation: core.serialization.lazyObject(
      () => updateSimulationTestRequest as unknown as core.serialization.ObjectSchema<any, any>,
    ),
  });
export const updateTestsRequestBodyResponse = updateTestsRequestBody;
export const updateTestsRequestBodyRequest = updateTestsRequestBody;
