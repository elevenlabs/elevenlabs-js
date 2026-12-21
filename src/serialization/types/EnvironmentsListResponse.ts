import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  environmentsListResponseRequest,
  environmentsListResponseResponse,
} from '../../api/types/EnvironmentsListResponse';
import type { EnvironmentResponse } from './EnvironmentResponse';

export const EnvironmentsListResponse: core.serialization.Schema<
  EnvironmentsListResponse.Raw,
  ElevenLabs.EnvironmentsListResponse
> = environmentsListResponseResponse;

export declare namespace EnvironmentsListResponse {
  export interface Raw {
    environments: EnvironmentResponse.Raw[];
  }
}
