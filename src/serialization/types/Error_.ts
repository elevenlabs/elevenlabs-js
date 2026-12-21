import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { errorRequest, errorResponse } from '../../api/types/Error_';

export const Error_: core.serialization.Schema<Error_.Raw, ElevenLabs.Error_> = errorResponse;

export declare namespace Error_ {
  export interface Raw {
    message: string;
    error: string;
    code: number;
    param?: string | null;
  }
}
