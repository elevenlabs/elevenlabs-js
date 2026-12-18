import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  updateTestsResponseRequest,
  updateTestsResponseResponse,
} from '../../../../../../api/resources/agents/resources/tests/types/UpdateTestsResponse';
import type { GetResponseUnitTestResponseModel as _GetResponseUnitTestResponseModel } from '../../../../../types/GetResponseUnitTestResponseModel';
import type { GetSimulationTestResponseModel as _GetSimulationTestResponseModel } from '../../../../../types/GetSimulationTestResponseModel';
import type { GetToolCallUnitTestResponseModel as _GetToolCallUnitTestResponseModel } from '../../../../../types/GetToolCallUnitTestResponseModel';

export const UpdateTestsResponse: core.serialization.Schema<
  UpdateTestsResponse.Raw,
  ElevenLabs.agents.tests.UpdateTestsResponse
> = updateTestsResponseResponse;

export declare namespace UpdateTestsResponse {
  export type Raw =
    | UpdateTestsResponse.Llm
    | UpdateTestsResponse.Tool
    | UpdateTestsResponse.Simulation;

  export interface Llm extends _GetResponseUnitTestResponseModel.Raw {
    type: 'llm';
  }
  export interface Tool extends _GetToolCallUnitTestResponseModel.Raw {
    type: 'tool';
  }
  export interface Simulation extends _GetSimulationTestResponseModel.Raw {
    type: 'simulation';
  }
}
