import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  resellerWelcomeCopyRequestRequest,
  resellerWelcomeCopyRequestResponse,
} from '../../../../../../api/resources/reception/resources/welcomeEmail/types/ResellerWelcomeCopyRequest';
import type { BookingDetailRow } from '../../../../../types/BookingDetailRow';
import type { ResellerWelcomeCopyRequestBodyItem } from './ResellerWelcomeCopyRequestBodyItem';
import type { ResellerWelcomeCopyRequestClosingItem } from './ResellerWelcomeCopyRequestClosingItem';
import type { ResellerWelcomeCopyRequestCtaLabelItem } from './ResellerWelcomeCopyRequestCtaLabelItem';
import type { ResellerWelcomeCopyRequestGreetingItem } from './ResellerWelcomeCopyRequestGreetingItem';
import type { ResellerWelcomeCopyRequestHeadingItem } from './ResellerWelcomeCopyRequestHeadingItem';
import type { ResellerWelcomeCopyRequestIntroItem } from './ResellerWelcomeCopyRequestIntroItem';
import type { ResellerWelcomeCopyRequestSubjectItem } from './ResellerWelcomeCopyRequestSubjectItem';

export const ResellerWelcomeCopyRequest: core.serialization.Schema<
  ResellerWelcomeCopyRequest.Raw,
  ElevenLabs.reception.welcomeEmail.ResellerWelcomeCopyRequest
> = resellerWelcomeCopyRequestResponse as unknown as core.serialization.Schema<
  ResellerWelcomeCopyRequest.Raw,
  ElevenLabs.reception.welcomeEmail.ResellerWelcomeCopyRequest
>;

export declare namespace ResellerWelcomeCopyRequest {
  export interface Raw {
    details_table?: BookingDetailRow.Raw[] | null;
    subject?: ResellerWelcomeCopyRequestSubjectItem.Raw[] | null;
    heading?: ResellerWelcomeCopyRequestHeadingItem.Raw[] | null;
    greeting?: ResellerWelcomeCopyRequestGreetingItem.Raw[] | null;
    intro?: ResellerWelcomeCopyRequestIntroItem.Raw[] | null;
    body?: ResellerWelcomeCopyRequestBodyItem.Raw[] | null;
    cta_label?: ResellerWelcomeCopyRequestCtaLabelItem.Raw[] | null;
    closing?: ResellerWelcomeCopyRequestClosingItem.Raw[] | null;
  }
}
