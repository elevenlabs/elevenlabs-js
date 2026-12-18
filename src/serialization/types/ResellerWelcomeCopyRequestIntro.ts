import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { resellerWelcomeCopyRequestIntroItem } from '../../api/resources/reception/resources/welcomeEmail/types/ResellerWelcomeCopyRequestIntroItem';
import type { ResellerWelcomeCopyRequestIntroItem } from '../resources/reception/resources/welcomeEmail/types/ResellerWelcomeCopyRequestIntroItem';

export const ResellerWelcomeCopyRequestIntro: core.serialization.Schema<
  ResellerWelcomeCopyRequestIntro.Raw,
  ElevenLabs.ResellerWelcomeCopyRequestIntro
> = core.serialization.list(core.serialization.lazy(() => resellerWelcomeCopyRequestIntroItem));

export declare namespace ResellerWelcomeCopyRequestIntro {
  export type Raw = ResellerWelcomeCopyRequestIntroItem.Raw[];
}
