import Image from "next/image";

export function SceneFallback({
  src,
  alt,
  className = "",
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  return (
    <div className={`relative h-full w-full overflow-hidden bg-[#2a2723] ${className}`}>
      <Image src={src} alt={alt} fill className="object-cover" sizes="100vw" priority />
    </div>
  );
}
