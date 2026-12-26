import Image from "next/image";

export function Brand() {
  return (
    <a className="brand" href="#home" aria-label="SURELO home">
      <Image src="/images/brand/surelo-transparent.png" alt="SURELO" width={840} height={201} sizes="(min-width: 1440px) 180px, (min-width: 760px) 152px, 136px" quality={85} />
    </a>
  );
}
