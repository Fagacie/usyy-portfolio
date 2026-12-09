import { useEffect, useState } from "react";
import { Layers } from "lucide-react";

export function ProjectImage({
  src,
  alt,
  wrapperClassName = "",
  imageClassName = "",
  loading = "lazy",
}: {
  src: string | null;
  alt: string;
  wrapperClassName?: string;
  imageClassName?: string;
  loading?: "eager" | "lazy";
}) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  return (
    <div className={wrapperClassName}>
      {src && !failed ? (
        <img
          src={src}
          alt={alt}
          loading={loading}
          onError={() => setFailed(true)}
          className={imageClassName}
        />
      ) : (
        <div
          aria-hidden="true"
          className="flex h-full w-full items-center justify-center bg-[#111113]"
          style={{
            backgroundImage:
              "radial-gradient(rgba(250,250,250,0.09) 1px, transparent 1px)",
            backgroundSize: "20px 20px",
          }}
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#27272A] bg-[#09090B] text-zinc-400">
            <Layers size={20} />
          </div>
        </div>
      )}
    </div>
  );
}
