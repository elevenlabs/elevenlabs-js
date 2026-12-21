import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  convAiUserSecretDbModelRequest,
  convAiUserSecretDbModelResponse,
} from '../../api/types/ConvAiUserSecretDbModel';

export const ConvAiUserSecretDbModel: core.serialization.Schema<
  ConvAiUserSecretDbModel.Raw,
  ElevenLabs.ConvAiUserSecretDbModel
> = convAiUserSecretDbModelResponse;

export declare namespace ConvAiUserSecretDbModel {
  export interface Raw {
    name: string;
    encrypted_value: string;
    nonce: string;
    id: string;
  }
}
