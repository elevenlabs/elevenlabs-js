import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  receptionResellerWorkspacesBillingPeriodsResponseRequest,
  receptionResellerWorkspacesBillingPeriodsResponseResponse,
} from '../../api/types/ReceptionResellerWorkspacesBillingPeriodsResponse';
import type { ReceptionResellerWorkspaceBillingPeriods } from './ReceptionResellerWorkspaceBillingPeriods';

export const ReceptionResellerWorkspacesBillingPeriodsResponse: core.serialization.Schema<
  ReceptionResellerWorkspacesBillingPeriodsResponse.Raw,
  ElevenLabs.ReceptionResellerWorkspacesBillingPeriodsResponse
> = receptionResellerWorkspacesBillingPeriodsResponseResponse;

export declare namespace ReceptionResellerWorkspacesBillingPeriodsResponse {
  export interface Raw {
    workspaces: ReceptionResellerWorkspaceBillingPeriods.Raw[];
    next_cursor?: string | null;
    has_more?: boolean | null;
  }
}
