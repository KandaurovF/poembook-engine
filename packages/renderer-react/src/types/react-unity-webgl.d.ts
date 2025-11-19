declare module "react-unity-webgl" {
  import * as React from "react";

  interface UnityContextConfig {
    loaderUrl: string;
    dataUrl: string;
    frameworkUrl: string;
    codeUrl: string;
  }

  export class UnityContext {
    constructor(config: UnityContextConfig);
    on(eventName: string, callback: (...params: any[]) => void): void;
    send(gameObject: string, methodName: string, parameter?: any): void;
    removeAllEventListeners(): void;
  }

  interface UnityProps {
    unityContext: UnityContext;
    style?: React.CSSProperties;
    className?: string;
    tabIndex?: number;
  }

  export default class Unity extends React.Component<UnityProps> {}
}
