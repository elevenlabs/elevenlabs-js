import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  syncSlackRequestersRequestRequest,
  syncSlackRequestersRequestResponse,
} from '../../../../../../api/resources/customerSupport/resources/requesters/types/SyncSlackRequestersRequest';

export const SyncSlackRequestersRequest: core.serialization.Schema<
  SyncSlackRequestersRequest.Raw,
  ElevenLabs.customerSupport.requesters.SyncSlackRequestersRequest
> = syncSlackRequestersRequestResponse;

export declare namespace SyncSlackRequestersRequest {
  export interface Raw {
    integration_connection_id: string;
  }
}
