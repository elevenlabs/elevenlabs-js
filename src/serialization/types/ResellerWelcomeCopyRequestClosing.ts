import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { resellerWelcomeCopyRequestClosingItem } from '../../api/resources/reception/resources/welcomeEmail/types/ResellerWelcomeCopyRequestClosingItem';
import type { ResellerWelcomeCopyRequestClosingItem } from '../resources/reception/resources/welcomeEmail/types/ResellerWelcomeCopyRequestClosingItem';

export const ResellerWelcomeCopyRequestClosing: core.serialization.Schema<
  ResellerWelcomeCopyRequestClosing.Raw,
  ElevenLabs.ResellerWelcomeCopyRequestClosing
> = core.serialization.list(core.serialization.lazy(() => resellerWelcomeCopyRequestClosingItem));

export declare namespace ResellerWelcomeCopyRequestClosing {
  export type Raw = ResellerWelcomeCopyRequestClosingItem.Raw[];
}
