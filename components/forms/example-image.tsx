import Image from "next/image";

type ExampleImageProps = {
  id: number;
  src: string;
  label: string;
  selectedExampleId: number | null;
  onClick: (exampleImage: {id: number; src: string; label: string}) => void;
}

const ExampleImage = ({id, src, label, selectedExampleId, onClick}: ExampleImageProps) => {
  return (
    <button
      type="button"
      onClick={() => onClick({id, src, label})}
      className={`bg-stone-200 rounded-md w-full aspect-square border-2 ${selectedExampleId === id ? 'border-dashed border-stone-500' : 'border-transparent'} hover:border-stone-400`}
    >
      <Image
        src={src}
        alt={label}
        width={120}
        height={120}
        draggable={false}
        className="w-full h-full object-cover rounded-sm" />
    </button>
  );
};

export default ExampleImage;