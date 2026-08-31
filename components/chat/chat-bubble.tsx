
type ChatBubbleProps = {
  message: string;
};

const ChatBubble = ({ message }: ChatBubbleProps) => {
  return (
    <div className="w-full flex justify-end mt-4">
      <div className="w-fit max-w-[75%] px-3 py-1 text-white bg-[linear-gradient(180deg,#366DF8_0%,#4378D8_100%)] shadow-inner-white rounded-md  text-wrap">
        {message}
      </div>
    </div>
  );
};

export default ChatBubble;