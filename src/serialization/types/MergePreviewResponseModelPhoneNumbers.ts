import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { mergePreviewResponseModelPhoneNumbersItem } from '../../api/types/MergePreviewResponseModelPhoneNumbersItem';
import type { MergePreviewResponseModelPhoneNumbersItem } from './MergePreviewResponseModelPhoneNumbersItem';

export const MergePreviewResponseModelPhoneNumbers: core.serialization.Schema<
  MergePreviewResponseModelPhoneNumbers.Raw,
  ElevenLabs.MergePreviewResponseModelPhoneNumbers
> = core.serialization.list(
  core.serialization.lazy(() => mergePreviewResponseModelPhoneNumbersItem),
);

export declare namespace MergePreviewResponseModelPhoneNumbers {
  export type Raw = MergePreviewResponseModelPhoneNumbersItem.Raw[];
}
