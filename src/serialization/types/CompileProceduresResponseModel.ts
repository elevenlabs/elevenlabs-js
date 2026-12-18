import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  compileProceduresResponseModelRequest,
  compileProceduresResponseModelResponse,
} from '../../api/types/CompileProceduresResponseModel';
import type { AgentWorkflowResponseModel } from './AgentWorkflowResponseModel';

export const CompileProceduresResponseModel: core.serialization.Schema<
  CompileProceduresResponseModel.Raw,
  ElevenLabs.CompileProceduresResponseModel
> = compileProceduresResponseModelResponse;

export declare namespace CompileProceduresResponseModel {
  export interface Raw {
    workflow: AgentWorkflowResponseModel.Raw;
  }
}
