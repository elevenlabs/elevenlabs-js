import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  resellerWelcomeCopyRequest,
  resellerWelcomeCopyResponse,
} from '../../api/types/ResellerWelcomeCopy';
import type { BookingDetailRow } from './BookingDetailRow';
import type { ResellerWelcomeCopyBodyItem } from './ResellerWelcomeCopyBodyItem';
import type { ResellerWelcomeCopyClosingItem } from './ResellerWelcomeCopyClosingItem';
import type { ResellerWelcomeCopyCtaLabelItem } from './ResellerWelcomeCopyCtaLabelItem';
import type { ResellerWelcomeCopyGreetingItem } from './ResellerWelcomeCopyGreetingItem';
import type { ResellerWelcomeCopyHeadingItem } from './ResellerWelcomeCopyHeadingItem';
import type { ResellerWelcomeCopyIntroItem } from './ResellerWelcomeCopyIntroItem';
import type { ResellerWelcomeCopySubjectItem } from './ResellerWelcomeCopySubjectItem';

export const ResellerWelcomeCopy: core.serialization.Schema<
  ResellerWelcomeCopy.Raw,
  ElevenLabs.ResellerWelcomeCopy
> = resellerWelcomeCopyResponse;

export declare namespace ResellerWelcomeCopy {
  export interface Raw {
    details_table?: BookingDetailRow.Raw[] | null;
    subject?: ResellerWelcomeCopySubjectItem.Raw[] | null;
    heading?: ResellerWelcomeCopyHeadingItem.Raw[] | null;
    greeting?: ResellerWelcomeCopyGreetingItem.Raw[] | null;
    intro?: ResellerWelcomeCopyIntroItem.Raw[] | null;
    body?: ResellerWelcomeCopyBodyItem.Raw[] | null;
    cta_label?: ResellerWelcomeCopyCtaLabelItem.Raw[] | null;
    closing?: ResellerWelcomeCopyClosingItem.Raw[] | null;
  }
}
