import * as core from '../../core';
import {
  GetPhoneNumbersPageResponseModelPhoneNumbersItem,
  getPhoneNumbersPageResponseModelPhoneNumbersItem,
} from './GetPhoneNumbersPageResponseModelPhoneNumbersItem';

export interface GetPhoneNumbersPageResponseModel {
  /** The phone numbers on this page */
  phoneNumbers: GetPhoneNumbersPageResponseModelPhoneNumbersItem[];
  /** Pass this value as `cursor` to fetch the next page. Null when there are no more results. */
  nextCursor?: string;
  /** Whether there are more results available */
  hasMore?: boolean;
}
/**
 * zurg schema for the GetPhoneNumbersPageResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const getPhoneNumbersPageResponseModel: core.serialization.Schema<
  any,
  GetPhoneNumbersPageResponseModel
> = core.serialization.object({
  phoneNumbers: core.serialization.property(
    'phone_numbers',
    core.serialization.list(
      core.serialization.lazy(() => getPhoneNumbersPageResponseModelPhoneNumbersItem),
    ),
  ),
  nextCursor: core.serialization.property('next_cursor', core.serialization.string().optional()),
  hasMore: core.serialization.property('has_more', core.serialization.boolean().optional()),
});
export const getPhoneNumbersPageResponseModelResponse = getPhoneNumbersPageResponseModel;
export const getPhoneNumbersPageResponseModelRequest = getPhoneNumbersPageResponseModel;
