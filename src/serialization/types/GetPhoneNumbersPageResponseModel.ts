import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  getPhoneNumbersPageResponseModelRequest,
  getPhoneNumbersPageResponseModelResponse,
} from '../../api/types/GetPhoneNumbersPageResponseModel';
import type { GetPhoneNumbersPageResponseModelPhoneNumbersItem } from './GetPhoneNumbersPageResponseModelPhoneNumbersItem';

export const GetPhoneNumbersPageResponseModel: core.serialization.Schema<
  GetPhoneNumbersPageResponseModel.Raw,
  ElevenLabs.GetPhoneNumbersPageResponseModel
> = getPhoneNumbersPageResponseModelResponse;

export declare namespace GetPhoneNumbersPageResponseModel {
  export interface Raw {
    phone_numbers: GetPhoneNumbersPageResponseModelPhoneNumbersItem.Raw[];
    next_cursor?: string | null;
    has_more?: boolean | null;
  }
}
