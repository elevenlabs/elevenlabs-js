import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  eraseUserMemoryRequestModelRequest,
  eraseUserMemoryRequestModelResponse,
} from '../../../../../../api/resources/agents/resources/userMemory/types/EraseUserMemoryRequestModel';

export const EraseUserMemoryRequestModel: core.serialization.Schema<
  EraseUserMemoryRequestModel.Raw,
  ElevenLabs.agents.userMemory.EraseUserMemoryRequestModel
> = eraseUserMemoryRequestModelResponse;

export declare namespace EraseUserMemoryRequestModel {
  export interface Raw {
    user_id: string;
    opt_out?: boolean | null;
  }
}
