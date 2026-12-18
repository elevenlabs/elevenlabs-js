import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  listTestsByIdsRequestModelRequest,
  listTestsByIdsRequestModelResponse,
} from '../../../../../../api/resources/agents/resources/tests/types/ListTestsByIdsRequestModel';

export const ListTestsByIdsRequestModel: core.serialization.Schema<
  ListTestsByIdsRequestModel.Raw,
  ElevenLabs.agents.tests.ListTestsByIdsRequestModel
> = listTestsByIdsRequestModelResponse;

export declare namespace ListTestsByIdsRequestModel {
  export interface Raw {
    test_ids: string[];
  }
}
