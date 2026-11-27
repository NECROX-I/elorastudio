import { useEffect, useRef, useState } from "react";
import Icon, { dataIcon } from "./Icon";

// One picture with a soft placeholder while it loads and a clean icon tile if the file is missing, so a broken path
// never shows a broken-image symbol. alt="" marks a decorative picture. `arch` crops it into the ELORA doorway shape.
export default function Media({ src, alt, icon, priority = false, arch = false, className = "", width = 1200, height = 800 }) {
  const [state, setState] = useState("loading"); // loading | ok | err
  const img = useRef(null);

  useEffect(() => {
    setState("loading");
    const el = img.current;
    if (el && el.complete && el.naturalWidth > 0) setState("ok"); // already cached
  }, [src]);

  return (
    <figure className={`media ${state}${arch ? " arch" : ""}${className ? ` ${className}` : ""}`}>
      {state !== "err" ? (
        <img
          ref={img}
          src={src}
          alt={alt ?? ""}
          width={width}
          height={height}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          fetchPriority={priority ? "high" : undefined}
          onLoad={() => setState("ok")}
          onError={() => setState("err")}
        />
      ) : (
        <span className="media__fb" role={alt ? "img" : undefined} aria-label={alt || undefined} aria-hidden={alt ? undefined : "true"}>
          <Icon name={dataIcon(icon)} size={34} />
        </span>
      )}
    </figure>
  );
}
