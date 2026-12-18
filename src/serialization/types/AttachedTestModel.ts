import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  attachedTestModelRequest,
  attachedTestModelResponse,
} from '../../api/types/AttachedTestModel';

export const AttachedTestModel: core.serialization.Schema<
  AttachedTestModel.Raw,
  ElevenLabs.AttachedTestModel
> = attachedTestModelResponse;

export declare namespace AttachedTestModel {
  export interface Raw {
    test_id: string;
    workflow_node_id?: string | null;
  }
}
