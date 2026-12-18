import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  getTestsResponseRequest,
  getTestsResponseResponse,
} from '../../../../../../api/resources/agents/resources/tests/types/GetTestsResponse';
import type { GetResponseUnitTestResponseModel as _GetResponseUnitTestResponseModel } from '../../../../../types/GetResponseUnitTestResponseModel';
import type { GetSimulationTestResponseModel as _GetSimulationTestResponseModel } from '../../../../../types/GetSimulationTestResponseModel';
import type { GetToolCallUnitTestResponseModel as _GetToolCallUnitTestResponseModel } from '../../../../../types/GetToolCallUnitTestResponseModel';

export const GetTestsResponse: core.serialization.Schema<
  GetTestsResponse.Raw,
  ElevenLabs.agents.tests.GetTestsResponse
> = getTestsResponseResponse;

export declare namespace GetTestsResponse {
  export type Raw = GetTestsResponse.Llm | GetTestsResponse.Tool | GetTestsResponse.Simulation;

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
