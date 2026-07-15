import { useState } from "react";

interface ProductArtworkProps {
  alt: string;
  className?: string;
  fallback: string;
  src: string;
}

export function ProductArtwork({
  alt,
  className = "",
  fallback,
  src,
}: ProductArtworkProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div className={`product-artwork ${failed ? "is-fallback" : ""} ${className}`.trim()}>
      {!failed ? <img alt={alt} src={src} onError={() => setFailed(true)} /> : null}
      <span aria-hidden={!failed}>{fallback}</span>
    </div>
  );
}
