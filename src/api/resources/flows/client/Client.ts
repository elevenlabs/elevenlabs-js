import * as core from '../../../../core';
import { BaseService } from '../../../../services/base-service';
import { BaseClientOptions, BaseRequestOptions } from '../../../../http/types';
import { ElevenLabsError } from '../../../../http/errors/throwable-error';
import { Supplier } from '../../../../http/utils/supplier';
import { TextToSpeechClient } from '../resources/textToSpeech/client/Client';
import { VideoClient } from '../resources/video/client/Client';
import { ImageClient } from '../resources/image/client/Client';
import { TemplatesClient } from '../resources/templates/client/Client';

export declare namespace FlowsClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Flows operations.
 * Provides methods to interact with Flows-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class FlowsClient extends BaseService {
  protected _textToSpeech: TextToSpeechClient | undefined;
  protected _video: VideoClient | undefined;
  protected _image: ImageClient | undefined;
  protected _templates: TemplatesClient | undefined;

  constructor(config1: BaseClientOptions = {}) {
    super(config1);
  }

  public get textToSpeech(): TextToSpeechClient {
    return (this._textToSpeech ??= new TextToSpeechClient(this._options));
  }

  public get video(): VideoClient {
    return (this._video ??= new VideoClient(this._options));
  }

  public get image(): ImageClient {
    return (this._image ??= new ImageClient(this._options));
  }

  public get templates(): TemplatesClient {
    return (this._templates ??= new TemplatesClient(this._options));
  }
}
