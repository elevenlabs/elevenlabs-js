import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { actorModelRequest, actorModelResponse } from '../../api/types/ActorModel';
import type { UserModel } from './UserModel';

export const ActorModel: core.serialization.Schema<ActorModel.Raw, ElevenLabs.ActorModel> =
  actorModelResponse;

export declare namespace ActorModel {
  export interface Raw {
    user: UserModel.Raw;
    app_name?: string | null;
    app_uid?: string | null;
    session?: Record<string, unknown> | null;
  }
}
