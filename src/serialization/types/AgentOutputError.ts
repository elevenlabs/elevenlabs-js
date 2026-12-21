import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  agentOutputErrorRequest,
  agentOutputErrorResponse,
} from '../../api/types/AgentOutputError';

export const AgentOutputError: core.serialization.Schema<
  AgentOutputError.Raw,
  ElevenLabs.AgentOutputError
> = agentOutputErrorResponse;

export declare namespace AgentOutputError {
  export interface Raw {
    type: string;
    code: string;
    message: string;
  }
}
