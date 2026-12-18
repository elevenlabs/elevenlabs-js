import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import {
  bodyDubAVideoOrAnAudioFileV1DubbingPostRequest,
  bodyDubAVideoOrAnAudioFileV1DubbingPostResponse,
} from '../../../../api/resources/dubbing/types/BodyDubAVideoOrAnAudioFileV1DubbingPost';
import type { DubRequestMode } from './DubRequestMode';

export const BodyDubAVideoOrAnAudioFileV1DubbingPost: core.serialization.Schema<
  BodyDubAVideoOrAnAudioFileV1DubbingPost.Raw,
  ElevenLabs.dubbing.BodyDubAVideoOrAnAudioFileV1DubbingPost
> = bodyDubAVideoOrAnAudioFileV1DubbingPostResponse;

export declare namespace BodyDubAVideoOrAnAudioFileV1DubbingPost {
  export interface Raw {
    file?: core.file.Uploadable | null;
    csv_file?: core.file.Uploadable | null;
    foreground_audio_file?: core.file.Uploadable | null;
    background_audio_file?: core.file.Uploadable | null;
    name?: string | null;
    source_url?: string | null;
    source_lang?: string | null;
    target_lang: string | null;
    target_accent?: string | null;
    num_speakers?: number | null;
    watermark?: boolean | null;
    start_time?: number | null;
    end_time?: number | null;
    highest_resolution?: boolean | null;
    drop_background_audio?: boolean | null;
    use_profanity_filter?: boolean | null;
    dubbing_studio?: boolean | null;
    disable_voice_cloning?: boolean | null;
    mode?: DubRequestMode.Raw | null;
    csv_fps?: number | null;
  }
}
