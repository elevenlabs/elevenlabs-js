import * as core from '../../core';
import {
  ResponseUnitTestModel as _ResponseUnitTestModel,
  responseUnitTestModel,
} from './ResponseUnitTestModel';
import {
  ToolCallUnitTestModel as _ToolCallUnitTestModel,
  toolCallUnitTestModel,
} from './ToolCallUnitTestModel';
import {
  SimulationTestModel as _SimulationTestModel,
  simulationTestModel,
} from './SimulationTestModel';

export type UnitTestRunResponseModelTestInfo =
  | UnitTestRunResponseModelTestInfo.Llm
  | UnitTestRunResponseModelTestInfo.Tool
  | UnitTestRunResponseModelTestInfo.Simulation;

export namespace UnitTestRunResponseModelTestInfo {
  export interface Llm extends _ResponseUnitTestModel {
    type: 'llm';
  }
  export interface Tool extends _ToolCallUnitTestModel {
    type: 'tool';
  }
  export interface Simulation extends _SimulationTestModel {
    type: 'simulation';
  }
}

export const unitTestRunResponseModelTestInfo: core.serialization.Schema<
  any,
  UnitTestRunResponseModelTestInfo
> = core.serialization.union(core.serialization.discriminant('type', 'type'), {
  llm: core.serialization.lazyObject(
    () => responseUnitTestModel as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  tool: core.serialization.lazyObject(
    () => toolCallUnitTestModel as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  simulation: core.serialization.lazyObject(
    () => simulationTestModel as unknown as core.serialization.ObjectSchema<any, any>,
  ),
});
export const unitTestRunResponseModelTestInfoResponse = unitTestRunResponseModelTestInfo;
export const unitTestRunResponseModelTestInfoRequest = unitTestRunResponseModelTestInfo;
