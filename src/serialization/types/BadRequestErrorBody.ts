import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  badRequestErrorBodyRequest,
  badRequestErrorBodyResponse,
} from '../../api/types/BadRequestErrorBody';

export const BadRequestErrorBody: core.serialization.Schema<
  BadRequestErrorBody.Raw,
  ElevenLabs.BadRequestErrorBody
> = badRequestErrorBodyResponse;

export declare namespace BadRequestErrorBody {
  export interface Raw {
    error?: string | null;
    message?: string | null;
  }
}
