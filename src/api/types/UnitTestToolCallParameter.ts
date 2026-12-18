import * as core from '../../core';
import {
  UnitTestToolCallParameterEval,
  unitTestToolCallParameterEval,
} from './UnitTestToolCallParameterEval';

export interface UnitTestToolCallParameter {
  eval: UnitTestToolCallParameterEval;
  path: string;
}
/**
 * zurg schema for the UnitTestToolCallParameter model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const unitTestToolCallParameter: core.serialization.Schema<any, UnitTestToolCallParameter> =
  core.serialization.object({
    eval: core.serialization.lazy(() => unitTestToolCallParameterEval),
    path: core.serialization.string(),
  });
export const unitTestToolCallParameterResponse = unitTestToolCallParameter;
export const unitTestToolCallParameterRequest = unitTestToolCallParameter;
