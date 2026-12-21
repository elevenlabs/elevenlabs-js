import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  createTestsRequestBodyRequest,
  createTestsRequestBodyResponse,
} from '../../../../../../api/resources/agents/resources/tests/types/CreateTestsRequestBody';
import type { CreateResponseUnitTestRequest as _CreateResponseUnitTestRequest } from '../../../../../types/CreateResponseUnitTestRequest';
import type { CreateSimulationTestRequest as _CreateSimulationTestRequest } from '../../../../../types/CreateSimulationTestRequest';
import type { CreateToolCallUnitTestRequest as _CreateToolCallUnitTestRequest } from '../../../../../types/CreateToolCallUnitTestRequest';

export const CreateTestsRequestBody: core.serialization.Schema<
  CreateTestsRequestBody.Raw,
  ElevenLabs.agents.tests.CreateTestsRequestBody
> = createTestsRequestBodyResponse;

export declare namespace CreateTestsRequestBody {
  export type Raw =
    | CreateTestsRequestBody.Llm
    | CreateTestsRequestBody.Tool
    | CreateTestsRequestBody.Simulation;

  export interface Llm extends _CreateResponseUnitTestRequest.Raw {
    type: 'llm';
  }
  export interface Tool extends _CreateToolCallUnitTestRequest.Raw {
    type: 'tool';
  }
  export interface Simulation extends _CreateSimulationTestRequest.Raw {
    type: 'simulation';
  }
}
