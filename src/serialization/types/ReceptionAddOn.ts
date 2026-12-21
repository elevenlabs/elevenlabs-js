import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { receptionAddOnRequest, receptionAddOnResponse } from '../../api/types/ReceptionAddOn';
import type { StrippedStr } from '../../api/types/StrippedStr';

export const ReceptionAddOn: core.serialization.Schema<
  ReceptionAddOn.Raw,
  ElevenLabs.ReceptionAddOn
> = receptionAddOnResponse;

export declare namespace ReceptionAddOn {
  export interface Raw {
    id?: string | null;
    name: StrippedStr;
    description?: StrippedStr | null;
    add_duration_minutes?: number | null;
    add_price?: number | null;
  }
}
