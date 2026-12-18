import type * as ElevenLabs from '../../../../../../../../api';
import * as core from '../../../../../../../../core';
import {
  updateTestSuiteInvocationRequestModelRequest,
  updateTestSuiteInvocationRequestModelResponse,
} from '../../../../../../../../api/resources/agents/resources/tests/resources/invocations/types/UpdateTestSuiteInvocationRequestModel';

export const UpdateTestSuiteInvocationRequestModel: core.serialization.Schema<
  UpdateTestSuiteInvocationRequestModel.Raw,
  ElevenLabs.agents.tests.invocations.UpdateTestSuiteInvocationRequestModel
> = updateTestSuiteInvocationRequestModelResponse;

export declare namespace UpdateTestSuiteInvocationRequestModel {
  export interface Raw {
    name: string | null;
  }
}
