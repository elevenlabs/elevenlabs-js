import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  unitTestToolCallParameterRequest,
  unitTestToolCallParameterResponse,
} from '../../api/types/UnitTestToolCallParameter';
import type { UnitTestToolCallParameterEval } from './UnitTestToolCallParameterEval';

export const UnitTestToolCallParameter: core.serialization.Schema<
  UnitTestToolCallParameter.Raw,
  ElevenLabs.UnitTestToolCallParameter
> = unitTestToolCallParameterResponse;

export declare namespace UnitTestToolCallParameter {
  export interface Raw {
    eval: UnitTestToolCallParameterEval.Raw;
    path: string;
  }
}
