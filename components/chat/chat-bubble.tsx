import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeRaw from "rehype-raw";
import { cleanMarkdown } from "@/lib/utils";

type ChatBubbleProps = {
  role: "user" | "assistant";
  content: string;
};

const ChatBubble = ({ role, content }: ChatBubbleProps) => {
  return role === "assistant"
    ? (
      <div className="prose prose-sm prose-stone max-w-none mt-2 font-sans text-sm sm:text-base">
        <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeRaw]}>{cleanMarkdown(content)}</ReactMarkdown>
      </div>
    )
    : (
      <div className="w-full flex justify-end mt-4">
        <div className="w-fit max-w-[75%] break-all px-3 py-1 text-white bg-[linear-gradient(180deg,#366DF8_0%,#4378D8_100%)] shadow-inner-white rounded-md text-wrap text-sm sm:text-base">
          {content}
        </div>
      </div>
    );
};

export default ChatBubble;