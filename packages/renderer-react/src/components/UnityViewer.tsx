import React, { useEffect } from "react";
import Unity, { UnityContext } from "react-unity-webgl";

type UnityViewerProps = {
  loaderUrl?: string;
  dataUrl?: string;
  frameworkUrl?: string;
  codeUrl?: string;
};

export const UnityViewer: React.FC<UnityViewerProps> = ({
  loaderUrl = "",
  dataUrl = "",
  frameworkUrl = "",
  codeUrl = "",
}) => {
  const unityContext = new UnityContext({
    loaderUrl,
    dataUrl,
    frameworkUrl,
    codeUrl,
  });

  useEffect(() => {
    return () => {
      unityContext.removeAllEventListeners();
    };
  }, []);

  return (
    <div style={{ width: "100%", height: "100%" }}>
      <Unity
        unityContext={unityContext}
        style={{ width: "100%", height: "100%" }}
      />
    </div>
  );
};
