import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  receptionServiceUpdateResponseRequest,
  receptionServiceUpdateResponseResponse,
} from '../../api/types/ReceptionServiceUpdateResponse';
import type { ReceptionService } from './ReceptionService';

export const ReceptionServiceUpdateResponse: core.serialization.Schema<
  ReceptionServiceUpdateResponse.Raw,
  ElevenLabs.ReceptionServiceUpdateResponse
> = receptionServiceUpdateResponseResponse;

export declare namespace ReceptionServiceUpdateResponse {
  export interface Raw {
    service?: ReceptionService.Raw | null;
    has_affected_events: boolean;
  }
}
