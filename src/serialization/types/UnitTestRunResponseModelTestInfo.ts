import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  unitTestRunResponseModelTestInfoRequest,
  unitTestRunResponseModelTestInfoResponse,
} from '../../api/types/UnitTestRunResponseModelTestInfo';
import type { ResponseUnitTestModel as _ResponseUnitTestModel } from './ResponseUnitTestModel';
import type { SimulationTestModel as _SimulationTestModel } from './SimulationTestModel';
import type { ToolCallUnitTestModel as _ToolCallUnitTestModel } from './ToolCallUnitTestModel';

export const UnitTestRunResponseModelTestInfo: core.serialization.Schema<
  UnitTestRunResponseModelTestInfo.Raw,
  ElevenLabs.UnitTestRunResponseModelTestInfo
> = unitTestRunResponseModelTestInfoResponse;

export declare namespace UnitTestRunResponseModelTestInfo {
  export type Raw =
    | UnitTestRunResponseModelTestInfo.Llm
    | UnitTestRunResponseModelTestInfo.Tool
    | UnitTestRunResponseModelTestInfo.Simulation;

  export interface Llm extends _ResponseUnitTestModel.Raw {
    type: 'llm';
  }
  export interface Tool extends _ToolCallUnitTestModel.Raw {
    type: 'tool';
  }
  export interface Simulation extends _SimulationTestModel.Raw {
    type: 'simulation';
  }
}
