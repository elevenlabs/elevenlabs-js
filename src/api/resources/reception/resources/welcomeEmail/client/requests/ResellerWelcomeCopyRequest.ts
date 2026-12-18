import {
  UpdateWelcomeEmailRequestLanguage,
  updateWelcomeEmailRequestLanguage,
} from '../../types/UpdateWelcomeEmailRequestLanguage';
import { BookingDetailRow, bookingDetailRow } from '../../../../../../types/BookingDetailRow';
import {
  ResellerWelcomeCopyRequestSubjectItem,
  resellerWelcomeCopyRequestSubjectItem,
} from '../../types/ResellerWelcomeCopyRequestSubjectItem';
import {
  ResellerWelcomeCopyRequestHeadingItem,
  resellerWelcomeCopyRequestHeadingItem,
} from '../../types/ResellerWelcomeCopyRequestHeadingItem';
import {
  ResellerWelcomeCopyRequestGreetingItem,
  resellerWelcomeCopyRequestGreetingItem,
} from '../../types/ResellerWelcomeCopyRequestGreetingItem';
import {
  ResellerWelcomeCopyRequestIntroItem,
  resellerWelcomeCopyRequestIntroItem,
} from '../../types/ResellerWelcomeCopyRequestIntroItem';
import {
  ResellerWelcomeCopyRequestBodyItem,
  resellerWelcomeCopyRequestBodyItem,
} from '../../types/ResellerWelcomeCopyRequestBodyItem';
import {
  ResellerWelcomeCopyRequestCtaLabelItem,
  resellerWelcomeCopyRequestCtaLabelItem,
} from '../../types/ResellerWelcomeCopyRequestCtaLabelItem';
import {
  ResellerWelcomeCopyRequestClosingItem,
  resellerWelcomeCopyRequestClosingItem,
} from '../../types/ResellerWelcomeCopyRequestClosingItem';

export interface ResellerWelcomeCopyRequest {
  language?: UpdateWelcomeEmailRequestLanguage;
  detailsTable?: BookingDetailRow[];
  subject?: ResellerWelcomeCopyRequestSubjectItem[];
  heading?: ResellerWelcomeCopyRequestHeadingItem[];
  greeting?: ResellerWelcomeCopyRequestGreetingItem[];
  intro?: ResellerWelcomeCopyRequestIntroItem[];
  body?: ResellerWelcomeCopyRequestBodyItem[];
  ctaLabel?: ResellerWelcomeCopyRequestCtaLabelItem[];
  closing?: ResellerWelcomeCopyRequestClosingItem[];
}
