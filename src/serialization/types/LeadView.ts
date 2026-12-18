import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { leadViewRequest, leadViewResponse } from '../../api/types/LeadView';
import type { FlattenedConfigOverrides } from './FlattenedConfigOverrides';
import type { LeadDeliveryView } from './LeadDeliveryView';
import type { TerminalDisposition } from './TerminalDisposition';

export const LeadView: core.serialization.Schema<LeadView.Raw, ElevenLabs.LeadView> =
  leadViewResponse;

export declare namespace LeadView {
  export interface Raw {
    lead_id: string;
    recipient_id: string | null;
    phone_number: string;
    phone_numbers?: string[] | null;
    phone_numbers_index: number;
    timezone_override?: string | null;
    user_id: string;
    attempt_count: number;
    failure_count: number;
    callback_count: number;
    redirect_count: number;
    do_not_call: boolean;
    terminal_disposition: TerminalDisposition.Raw | null;
    created_at_unix: number | null;
    updated_at_unix: number;
    dynamic_variables: Record<string, unknown>;
    overrides: FlattenedConfigOverrides.Raw;
    delivery?: LeadDeliveryView.Raw | null;
  }
}
