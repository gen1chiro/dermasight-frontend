import Image from "next/image";

type FeatureTileProps = {
  id: number,
  tag: string,
  header: string,
  description: string,
  imageSrc: string
};

const FeatureTile = ({id, tag, header, description, imageSrc}: FeatureTileProps) => {
  return (
    <div className="max-w-4xl flex flex-col items-center md:flex-row md:items-stretch gap-4">
      <div className="relative w-full md:w-97.5 h-64 md:h-auto min-h-[250px]">
        <Image
          src={imageSrc}
          alt={`feature-${id}`}
          fill
          sizes="(max-width: 768px) 100vw, 390px"
          loading={id === 1 ? "eager" : undefined}
          className="object-cover rounded-lg"
        />
      </div>
      <div className="flex-1 flex flex-col items-start justify-center relative gap-4 md:gap-0">
        <p className="md:absolute md:top-0 font-mono text-sm">[{id}] {tag}</p>
        <div>
          <h1 className="font-serif text-3xl lg:text-4xl">{header}</h1>
          <p className="text-base">{description}</p>
        </div>
      </div>
    </div>
  );
};

export default FeatureTile;