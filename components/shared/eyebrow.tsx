
type EyebrowProps = {
  text: string;
};

const Eyebrow = ({ text }: EyebrowProps) => {
  return (
    <div className="flex items-center justify-center gap-2">
      <div className="w-3 h-3 bg-gradient-to-tr from-[#60A5FA] to-[#CEE4FF]"/>
      <p className="font-mono text-xs">{text}</p>
    </div>
  );
};

export default Eyebrow;