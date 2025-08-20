import { Typography } from "components/Typography";
import Markdown from "markdown-to-jsx";

interface Props {
  answer: string;
  question: string;
}

export const DetailCard = ({ question, answer }: Props) => (
  <div className="flex flex-1 flex-col lg:p-12 p-5 rounded-3xl gap-6 border border-grey-100 max-w-[400px] md:max-w-[624px] h-full">
    <div className="flex flex-col gap-2 h-full">
      <Typography
        tag="h3"
        className="font-semibold !m-0 leading-[42px] text-[28px] text-center lg:text-center items-center text-light-50"
      >
        {question}
      </Typography>
      <div style={{ color: "white", padding: "10px" }}>
        <Markdown
          options={{
            overrides: {
              p: {
                component: "p",
                props: { className: "text-light-50 mb-4" },
              },
              strong: {
                component: "strong",
                props: { className: "font-bold" },
              },
              a: {
                component: "a",
                props: {
                  target: "_blank",
                  rel: "noopener noreferrer",
                  className: "text-blue-500 underline",
                },
              },
              ul: {
                component: "ul",
                props: { className: "list-disc pl-6 mb-4" },
              },
              ol: {
                component: "ol",
                props: { className: "list-decimal pl-6 mb-4" },
              },
              li: {
                component: "li",
                props: { className: "mb-2" },
              },
            },
          }}
        >
          {answer}
        </Markdown>
      </div>
    </div>
  </div>
);
