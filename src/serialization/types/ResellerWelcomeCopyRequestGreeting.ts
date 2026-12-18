import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { resellerWelcomeCopyRequestGreetingItem } from '../../api/resources/reception/resources/welcomeEmail/types/ResellerWelcomeCopyRequestGreetingItem';
import type { ResellerWelcomeCopyRequestGreetingItem } from '../resources/reception/resources/welcomeEmail/types/ResellerWelcomeCopyRequestGreetingItem';

export const ResellerWelcomeCopyRequestGreeting: core.serialization.Schema<
  ResellerWelcomeCopyRequestGreeting.Raw,
  ElevenLabs.ResellerWelcomeCopyRequestGreeting
> = core.serialization.list(core.serialization.lazy(() => resellerWelcomeCopyRequestGreetingItem));

export declare namespace ResellerWelcomeCopyRequestGreeting {
  export type Raw = ResellerWelcomeCopyRequestGreetingItem.Raw[];
}
