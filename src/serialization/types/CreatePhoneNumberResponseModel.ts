import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  createPhoneNumberResponseModelRequest,
  createPhoneNumberResponseModelResponse,
} from '../../api/types/CreatePhoneNumberResponseModel';

export const CreatePhoneNumberResponseModel: core.serialization.Schema<
  CreatePhoneNumberResponseModel.Raw,
  ElevenLabs.CreatePhoneNumberResponseModel
> = createPhoneNumberResponseModelResponse;

export declare namespace CreatePhoneNumberResponseModel {
  export interface Raw {
    phone_number_id: string;
  }
}
