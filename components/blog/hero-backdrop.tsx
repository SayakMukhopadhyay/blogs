import Image from 'next/image';

export function HeroBackdrop({ src, alt = '' }: { src: string; alt?: string }) {
  return (
    <div className="hero-backdrop absolute inset-0">
      <div className="absolute inset-y-0 right-0 left-(--cover-start) max-sm:left-0">
        <Image src={src} alt={alt} fill sizes="100vw" preload className="object-cover object-[56%_50%]" />
      </div>
      <div className="hero-shade absolute inset-0" />
    </div>
  );
}
