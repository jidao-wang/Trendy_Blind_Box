import { useState } from "react";

interface ProductArtworkProps {
  alt: string;
  className?: string;
  fallback: string;
  src?: string;
}

export function ProductArtwork({
  alt,
  className = "",
  fallback,
  src,
}: ProductArtworkProps) {
  const [failed, setFailed] = useState(false);
  const showImage = Boolean(src) && !failed;

  return (
    <div className={`product-artwork ${showImage ? "" : "is-fallback"} ${className}`.trim()}>
      {showImage ? <img alt={alt} src={src} onError={() => setFailed(true)} /> : null}
      <span aria-hidden={showImage}>{fallback}</span>
    </div>
  );
}
