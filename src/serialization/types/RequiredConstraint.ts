import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  requiredConstraintRequest,
  requiredConstraintResponse,
} from '../../api/types/RequiredConstraint';

export const RequiredConstraint: core.serialization.Schema<
  RequiredConstraint.Raw,
  ElevenLabs.RequiredConstraint
> = requiredConstraintResponse;

export declare namespace RequiredConstraint {
  export interface Raw {
    required: string[];
  }
}
