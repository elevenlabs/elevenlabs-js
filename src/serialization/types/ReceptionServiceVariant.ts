import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  receptionServiceVariantRequest,
  receptionServiceVariantResponse,
} from '../../api/types/ReceptionServiceVariant';

export const ReceptionServiceVariant: core.serialization.Schema<
  ReceptionServiceVariant.Raw,
  ElevenLabs.ReceptionServiceVariant
> = receptionServiceVariantResponse;

export declare namespace ReceptionServiceVariant {
  export interface Raw {
    id?: string | null;
    duration_minutes: number;
    price?: number | null;
    is_active?: boolean | null;
  }
}
