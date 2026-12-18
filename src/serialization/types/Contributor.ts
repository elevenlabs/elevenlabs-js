import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { contributorRequest, contributorResponse } from '../../api/types/Contributor';

export const Contributor: core.serialization.Schema<Contributor.Raw, ElevenLabs.Contributor> =
  contributorResponse;

export declare namespace Contributor {
  export interface Raw {
    name: string;
    role: string;
    bio?: string | null;
    profile_id?: string | null;
  }
}
