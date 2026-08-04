
type ProcessTileProps = {
  id: number;
  header: string;
  description: string;
};

const ProcessTile = ({ id, header, description }: ProcessTileProps) => {
  return (
    <div className="col-span-1 flex flex-col items-start justify-center gap-2 font-sans">
      <p className="text-black text-xl font-medium">[ {id} ] {header}</p>
      <p className="text-zinc-700 text-base ml-10">{description}</p>
    </div>
  );
};

export default ProcessTile;