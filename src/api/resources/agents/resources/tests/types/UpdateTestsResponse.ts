import * as core from '../../../../../../core';
import {
  GetResponseUnitTestResponseModel as _GetResponseUnitTestResponseModel,
  getResponseUnitTestResponseModel,
} from '../../../../../types/GetResponseUnitTestResponseModel';
import {
  GetToolCallUnitTestResponseModel as _GetToolCallUnitTestResponseModel,
  getToolCallUnitTestResponseModel,
} from '../../../../../types/GetToolCallUnitTestResponseModel';
import {
  GetSimulationTestResponseModel as _GetSimulationTestResponseModel,
  getSimulationTestResponseModel,
} from '../../../../../types/GetSimulationTestResponseModel';

export type UpdateTestsResponse =
  | UpdateTestsResponse.Llm
  | UpdateTestsResponse.Tool
  | UpdateTestsResponse.Simulation;

export namespace UpdateTestsResponse {
  export interface Llm extends _GetResponseUnitTestResponseModel {
    type: 'llm';
  }
  export interface Tool extends _GetToolCallUnitTestResponseModel {
    type: 'tool';
  }
  export interface Simulation extends _GetSimulationTestResponseModel {
    type: 'simulation';
  }
}

export const updateTestsResponse: core.serialization.Schema<any, UpdateTestsResponse> =
  core.serialization.union(core.serialization.discriminant('type', 'type'), {
    llm: core.serialization.lazyObject(
      () =>
        getResponseUnitTestResponseModel as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    tool: core.serialization.lazyObject(
      () =>
        getToolCallUnitTestResponseModel as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    simulation: core.serialization.lazyObject(
      () => getSimulationTestResponseModel as unknown as core.serialization.ObjectSchema<any, any>,
    ),
  });
export const updateTestsResponseResponse = updateTestsResponse;
export const updateTestsResponseRequest = updateTestsResponse;
