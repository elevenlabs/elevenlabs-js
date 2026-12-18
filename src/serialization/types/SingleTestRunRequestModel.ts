import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  singleTestRunRequestModelRequest,
  singleTestRunRequestModelResponse,
} from '../../api/types/SingleTestRunRequestModel';

export const SingleTestRunRequestModel: core.serialization.Schema<
  SingleTestRunRequestModel.Raw,
  ElevenLabs.SingleTestRunRequestModel
> = singleTestRunRequestModelResponse;

export declare namespace SingleTestRunRequestModel {
  export interface Raw {
    test_id: string;
    workflow_node_id?: string | null;
    root_folder_id?: string | null;
    root_folder_name?: string | null;
  }
}
