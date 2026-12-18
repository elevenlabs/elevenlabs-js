import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { resellerWelcomeCopyCtaLabelItem } from '../../api/types/ResellerWelcomeCopyCtaLabelItem';
import type { ResellerWelcomeCopyCtaLabelItem } from './ResellerWelcomeCopyCtaLabelItem';

export const ResellerWelcomeCopyCtaLabel: core.serialization.Schema<
  ResellerWelcomeCopyCtaLabel.Raw,
  ElevenLabs.ResellerWelcomeCopyCtaLabel
> = core.serialization.list(core.serialization.lazy(() => resellerWelcomeCopyCtaLabelItem));

export declare namespace ResellerWelcomeCopyCtaLabel {
  export type Raw = ResellerWelcomeCopyCtaLabelItem.Raw[];
}
