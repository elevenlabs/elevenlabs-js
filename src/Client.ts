import { ElevenLabsEnvironment } from './http/environment';
import {
  BaseClientOptions,
  BaseRequestOptions,
  NormalizedClientOptions,
  core,
  normalizeClientOptions,
} from './http/types';
import { Supplier } from './http/utils/supplier';
import { makePassthroughRequest } from './http/utils/passthrough-request';
import { RUNTIME } from './http/utils/runtime';
import { HistoryClient } from './api/resources/history/client/Client';
import { TextToSoundEffectsClient } from './api/resources/textToSoundEffects/client/Client';
import { AudioIsolationClient } from './api/resources/audioIsolation/client/Client';
import { AudioEffectsClient } from './api/resources/audioEffects/client/Client';
import { SamplesClient } from './api/resources/samples/client/Client';
import { VoicesClient } from './api/resources/voices/client/Client';
import { DubbingClient } from './api/resources/dubbing/client/Client';
import { AgentsClient } from './api/resources/agents/client/Client';
import { TextToSpeechClient } from './api/resources/textToSpeech/client/Client';
import { FlowsClient } from './api/resources/flows/client/Client';
import { TextToDialogueClient } from './api/resources/textToDialogue/client/Client';
import { SpeechToSpeechClient } from './api/resources/speechToSpeech/client/Client';
import { TextToVoiceClient } from './api/resources/textToVoice/client/Client';
import { UserClient } from './api/resources/user/client/Client';
import { StudioClient } from './api/resources/studio/client/Client';
import { PronunciationDictionariesClient } from './api/resources/pronunciationDictionaries/client/Client';
import { AudioNativeClient } from './api/resources/audioNative/client/Client';
import { LipsyncClient } from './api/resources/lipsync/client/Client';
import { SpeechToTextClient } from './api/resources/speechToText/client/Client';
import { ModelsClient } from './api/resources/models/client/Client';
import { ContentProvenanceClient } from './api/resources/contentProvenance/client/Client';
import { ReceptionClient } from './api/resources/reception/client/Client';
import { WorkspacesClient } from './api/resources/workspaces/client/Client';
import { ServiceAccountsClient } from './api/resources/serviceAccounts/client/Client';
import { WorkspaceClient } from './api/resources/workspace/client/Client';
import { WebhooksClient } from './api/resources/webhooks/client/Client';
import { TokensClient } from './api/resources/tokens/client/Client';
import { ForcedAlignmentClient } from './api/resources/forcedAlignment/client/Client';
import { CustomerSupportClient } from './api/resources/customerSupport/client/Client';
import { SpeechEngineClient } from './api/resources/speechEngine/client/Client';
import { EnvironmentVariablesClient } from './api/resources/environmentVariables/client/Client';
import { EnvironmentsClient } from './api/resources/environments/client/Client';
import { MusicClient } from './api/resources/music/client/Client';
import { ProductionsClient } from './api/resources/productions/client/Client';
import { AssetsClient } from './api/resources/assets/client/Client';
import { TextToDialogueMultiContextClient } from './api/resources/textToDialogueMultiContext/client/Client';
import { TextToSpeechMultiContextClient } from './api/resources/textToSpeechMultiContext/client/Client';
import { TranslationClient } from './api/resources/translation/client/Client';
import { SubtitlingClient } from './api/resources/subtitling/client/Client';

export declare namespace ElevenLabsClient {
  export type Options = BaseClientOptions;
  export interface RequestOptions extends BaseRequestOptions {}
}

export class ElevenLabsClient {
  protected readonly _options: NormalizedClientOptions<BaseClientOptions>;

  protected _history: HistoryClient | undefined;

  protected _textToSoundEffects: TextToSoundEffectsClient | undefined;

  protected _audioIsolation: AudioIsolationClient | undefined;

  protected _audioEffects: AudioEffectsClient | undefined;

  protected _samples: SamplesClient | undefined;

  protected _voices: VoicesClient | undefined;

  protected _dubbing: DubbingClient | undefined;

  protected _agents: AgentsClient | undefined;

  protected _textToSpeech: TextToSpeechClient | undefined;

  protected _flows: FlowsClient | undefined;

  protected _textToDialogue: TextToDialogueClient | undefined;

  protected _speechToSpeech: SpeechToSpeechClient | undefined;

  protected _textToVoice: TextToVoiceClient | undefined;

  protected _user: UserClient | undefined;

  protected _studio: StudioClient | undefined;

  protected _pronunciationDictionaries: PronunciationDictionariesClient | undefined;

  protected _audioNative: AudioNativeClient | undefined;

  protected _lipsync: LipsyncClient | undefined;

  protected _speechToText: SpeechToTextClient | undefined;

  protected _models: ModelsClient | undefined;

  protected _contentProvenance: ContentProvenanceClient | undefined;

  protected _reception: ReceptionClient | undefined;

  protected _workspaces: WorkspacesClient | undefined;

  protected _serviceAccounts: ServiceAccountsClient | undefined;

  protected _workspace: WorkspaceClient | undefined;

  protected _webhooks: WebhooksClient | undefined;

  protected _tokens: TokensClient | undefined;

  protected _forcedAlignment: ForcedAlignmentClient | undefined;

  protected _customerSupport: CustomerSupportClient | undefined;

  protected _speechEngine: SpeechEngineClient | undefined;

  protected _environmentVariables: EnvironmentVariablesClient | undefined;

  protected _environments: EnvironmentsClient | undefined;

  protected _music: MusicClient | undefined;

  protected _productions: ProductionsClient | undefined;

  protected _assets: AssetsClient | undefined;

  protected _textToDialogueMultiContext: TextToDialogueMultiContextClient | undefined;

  protected _textToSpeechMultiContext: TextToSpeechMultiContextClient | undefined;

  protected _translation: TranslationClient | undefined;

  protected _subtitling: SubtitlingClient | undefined;

  constructor(options: BaseClientOptions = {}) {
    this._options = normalizeClientOptions(options);
  }

  public get history(): HistoryClient {
    return (this._history ??= new HistoryClient(this._options));
  }

  public get textToSoundEffects(): TextToSoundEffectsClient {
    return (this._textToSoundEffects ??= new TextToSoundEffectsClient(this._options));
  }

  public get audioIsolation(): AudioIsolationClient {
    return (this._audioIsolation ??= new AudioIsolationClient(this._options));
  }

  public get audioEffects(): AudioEffectsClient {
    return (this._audioEffects ??= new AudioEffectsClient(this._options));
  }

  public get samples(): SamplesClient {
    return (this._samples ??= new SamplesClient(this._options));
  }

  public get voices(): VoicesClient {
    return (this._voices ??= new VoicesClient(this._options));
  }

  public get dubbing(): DubbingClient {
    return (this._dubbing ??= new DubbingClient(this._options));
  }

  public get agents(): AgentsClient {
    return (this._agents ??= new AgentsClient(this._options));
  }

  public get textToSpeech(): TextToSpeechClient {
    return (this._textToSpeech ??= new TextToSpeechClient(this._options));
  }

  public get flows(): FlowsClient {
    return (this._flows ??= new FlowsClient(this._options));
  }

  public get textToDialogue(): TextToDialogueClient {
    return (this._textToDialogue ??= new TextToDialogueClient(this._options));
  }

  public get speechToSpeech(): SpeechToSpeechClient {
    return (this._speechToSpeech ??= new SpeechToSpeechClient(this._options));
  }

  public get textToVoice(): TextToVoiceClient {
    return (this._textToVoice ??= new TextToVoiceClient(this._options));
  }

  public get user(): UserClient {
    return (this._user ??= new UserClient(this._options));
  }

  public get studio(): StudioClient {
    return (this._studio ??= new StudioClient(this._options));
  }

  public get pronunciationDictionaries(): PronunciationDictionariesClient {
    return (this._pronunciationDictionaries ??= new PronunciationDictionariesClient(this._options));
  }

  public get audioNative(): AudioNativeClient {
    return (this._audioNative ??= new AudioNativeClient(this._options));
  }

  public get lipsync(): LipsyncClient {
    return (this._lipsync ??= new LipsyncClient(this._options));
  }

  public get speechToText(): SpeechToTextClient {
    return (this._speechToText ??= new SpeechToTextClient(this._options));
  }

  public get models(): ModelsClient {
    return (this._models ??= new ModelsClient(this._options));
  }

  public get contentProvenance(): ContentProvenanceClient {
    return (this._contentProvenance ??= new ContentProvenanceClient(this._options));
  }

  public get reception(): ReceptionClient {
    return (this._reception ??= new ReceptionClient(this._options));
  }

  public get workspaces(): WorkspacesClient {
    return (this._workspaces ??= new WorkspacesClient(this._options));
  }

  public get serviceAccounts(): ServiceAccountsClient {
    return (this._serviceAccounts ??= new ServiceAccountsClient(this._options));
  }

  public get workspace(): WorkspaceClient {
    return (this._workspace ??= new WorkspaceClient(this._options));
  }

  public get webhooks(): WebhooksClient {
    return (this._webhooks ??= new WebhooksClient(this._options));
  }

  public get tokens(): TokensClient {
    return (this._tokens ??= new TokensClient(this._options));
  }

  public get forcedAlignment(): ForcedAlignmentClient {
    return (this._forcedAlignment ??= new ForcedAlignmentClient(this._options));
  }

  public get customerSupport(): CustomerSupportClient {
    return (this._customerSupport ??= new CustomerSupportClient(this._options));
  }

  public get speechEngine(): SpeechEngineClient {
    return (this._speechEngine ??= new SpeechEngineClient(this._options));
  }

  public get environmentVariables(): EnvironmentVariablesClient {
    return (this._environmentVariables ??= new EnvironmentVariablesClient(this._options));
  }

  public get environments(): EnvironmentsClient {
    return (this._environments ??= new EnvironmentsClient(this._options));
  }

  public get music(): MusicClient {
    return (this._music ??= new MusicClient(this._options));
  }

  public get productions(): ProductionsClient {
    return (this._productions ??= new ProductionsClient(this._options));
  }

  public get assets(): AssetsClient {
    return (this._assets ??= new AssetsClient(this._options));
  }

  public get textToDialogueMultiContext(): TextToDialogueMultiContextClient {
    return (this._textToDialogueMultiContext ??= new TextToDialogueMultiContextClient(
      this._options,
    ));
  }

  public get textToSpeechMultiContext(): TextToSpeechMultiContextClient {
    return (this._textToSpeechMultiContext ??= new TextToSpeechMultiContextClient(this._options));
  }

  public get translation(): TranslationClient {
    return (this._translation ??= new TranslationClient(this._options));
  }

  public get subtitling(): SubtitlingClient {
    return (this._subtitling ??= new SubtitlingClient(this._options));
  }

  /**
   * Escape hatch for calling an endpoint this SDK doesn't wrap: resolves `input` against the
   * configured baseUrl/environment, applies the SDK's default headers, auth, timeout, and retry
   * policy, and returns the raw `Response` — no request/response schema validation.
   */
  public async fetch(
    input: Request | string | URL,
    init?: RequestInit,
    requestOptions?: core.PassthroughRequest.RequestOptions,
  ): Promise<Response> {
    const identityHeaders = {
      'X-Fern-Language': 'JavaScript',
      'X-Fern-SDK-Name': '@elevenlabs/elevenlabs-js',
      'X-Fern-SDK-Version': '3.0.909',
      'User-Agent': '@elevenlabs/elevenlabs-js/3.0.909',
      'X-Fern-Runtime': RUNTIME.type,
      ...(RUNTIME.version !== undefined ? { 'X-Fern-Runtime-Version': RUNTIME.version } : {}),
    };
    return makePassthroughRequest(
      input,
      init,
      {
        baseUrl: this._options.baseUrl ?? this._options.environment,
        headers: { ...identityHeaders, ...this._options.headers },
        authHeaders: {
          'xi-api-key':
            (await Supplier.get(this._options.apiKey)) ?? process.env?.['ELEVENLABS_API_KEY'],
        },
        timeoutInSeconds: this._options.timeoutInSeconds,
        maxRetries: this._options.maxRetries,
        fetch: this._options.fetch,
        logging: this._options.logging,
      },
      requestOptions,
    );
  }
}
