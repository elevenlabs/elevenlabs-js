import * as core from '../../../../../../core';
import {
  CreateResponseUnitTestRequest as _CreateResponseUnitTestRequest,
  createResponseUnitTestRequest,
} from '../../../../../types/CreateResponseUnitTestRequest';
import {
  CreateToolCallUnitTestRequest as _CreateToolCallUnitTestRequest,
  createToolCallUnitTestRequest,
} from '../../../../../types/CreateToolCallUnitTestRequest';
import {
  CreateSimulationTestRequest as _CreateSimulationTestRequest,
  createSimulationTestRequest,
} from '../../../../../types/CreateSimulationTestRequest';

/**
 * Create Chat Response Test Request Information
 */
export type CreateTestsRequestBody =
  | CreateTestsRequestBody.Llm
  | CreateTestsRequestBody.Tool
  | CreateTestsRequestBody.Simulation;

export namespace CreateTestsRequestBody {
  export interface Llm extends _CreateResponseUnitTestRequest {
    type: 'llm';
  }
  export interface Tool extends _CreateToolCallUnitTestRequest {
    type: 'tool';
  }
  export interface Simulation extends _CreateSimulationTestRequest {
    type: 'simulation';
  }
}

export const createTestsRequestBody: core.serialization.Schema<any, CreateTestsRequestBody> =
  core.serialization.union(core.serialization.discriminant('type', 'type'), {
    llm: core.serialization.lazyObject(
      () => createResponseUnitTestRequest as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    tool: core.serialization.lazyObject(
      () => createToolCallUnitTestRequest as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    simulation: core.serialization.lazyObject(
      () => createSimulationTestRequest as unknown as core.serialization.ObjectSchema<any, any>,
    ),
  });
export const createTestsRequestBodyResponse = createTestsRequestBody;
export const createTestsRequestBodyRequest = createTestsRequestBody;
