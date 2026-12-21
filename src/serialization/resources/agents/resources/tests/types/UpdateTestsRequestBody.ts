import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  updateTestsRequestBodyRequest,
  updateTestsRequestBodyResponse,
} from '../../../../../../api/resources/agents/resources/tests/types/UpdateTestsRequestBody';
import type { UpdateResponseUnitTestRequest as _UpdateResponseUnitTestRequest } from '../../../../../types/UpdateResponseUnitTestRequest';
import type { UpdateSimulationTestRequest as _UpdateSimulationTestRequest } from '../../../../../types/UpdateSimulationTestRequest';
import type { UpdateToolCallUnitTestRequest as _UpdateToolCallUnitTestRequest } from '../../../../../types/UpdateToolCallUnitTestRequest';

export const UpdateTestsRequestBody: core.serialization.Schema<
  UpdateTestsRequestBody.Raw,
  ElevenLabs.agents.tests.UpdateTestsRequestBody
> = updateTestsRequestBodyResponse;

export declare namespace UpdateTestsRequestBody {
  export type Raw =
    | UpdateTestsRequestBody.Llm
    | UpdateTestsRequestBody.Tool
    | UpdateTestsRequestBody.Simulation;

  export interface Llm extends _UpdateResponseUnitTestRequest.Raw {
    type: 'llm';
  }
  export interface Tool extends _UpdateToolCallUnitTestRequest.Raw {
    type: 'tool';
  }
  export interface Simulation extends _UpdateSimulationTestRequest.Raw {
    type: 'simulation';
  }
}
