import Image from "next/image";

type ExampleImageProps = {
  id: number;
  src: string;
  label: string;
  selectedExampleId: number | null;
  onClick: (exampleImage: {id: number; src: string; label: string}) => void;
}

const ExampleImage = ({id, src, label, selectedExampleId, onClick}: ExampleImageProps) => {
  const isSelected = selectedExampleId === id;

  return (
    <button
      type="button"
      onClick={() => onClick({id, src, label})}
      className={`bg-stone-200 rounded-md w-full aspect-square border-2 ${isSelected ? 'border-dashed border-stone-500' : 'border-transparent'} hover:border-stone-400`}
    >
      <Image
        src={src}
        alt={label}
        width={300}
        height={300}
        draggable={false}
        className={`w-full h-full object-cover aspect-square rounded-sm transition-all duration-200 grayscale hover:grayscale-0 ${isSelected ? 'grayscale-50' : 'grayscale'}`} />
    </button>
  );
};

export default ExampleImage;