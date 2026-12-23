import Image from "next/image";

export function Brand() {
  return (
    <a className="brand" href="#home" aria-label="SURELO home">
      <Image src="/images/brand/surelo.png" alt="SURELO" width={840} height={201} sizes="160px" quality={85} />
    </a>
  );
}
