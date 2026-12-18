import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { resellerWelcomeCopyRequestCtaLabelItem } from '../../api/resources/reception/resources/welcomeEmail/types/ResellerWelcomeCopyRequestCtaLabelItem';
import type { ResellerWelcomeCopyRequestCtaLabelItem } from '../resources/reception/resources/welcomeEmail/types/ResellerWelcomeCopyRequestCtaLabelItem';

export const ResellerWelcomeCopyRequestCtaLabel: core.serialization.Schema<
  ResellerWelcomeCopyRequestCtaLabel.Raw,
  ElevenLabs.ResellerWelcomeCopyRequestCtaLabel
> = core.serialization.list(core.serialization.lazy(() => resellerWelcomeCopyRequestCtaLabelItem));

export declare namespace ResellerWelcomeCopyRequestCtaLabel {
  export type Raw = ResellerWelcomeCopyRequestCtaLabelItem.Raw[];
}
