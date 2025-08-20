import { Typography } from "components/Typography";
import { CHECK_HIGHLIGHTED_TEXT } from "utils/regex";
import { cn } from "utils/utils";

interface HighlightHTML {
  text: string;
  highlightWords?: string[];
  highlightColors?: string[];
  heavy?: boolean;
  medium?: boolean;
  normal?: boolean;
  isTextBlack?: boolean;
  customClass?: string;
  tag?: "h1" | "h2" | "h3" | "h4" | "p" | "span";
  bold?: boolean;
}

export const HighlightedText = ({
  text,
  highlightWords,
  heavy = false,
  medium,
  normal,
  isTextBlack = false,
  highlightColors = [],
  customClass,
  bold = false,
  tag = "span",
}: HighlightHTML) => {
  const escapeRegExp = (data: string) =>
    data.replace(CHECK_HIGHLIGHTED_TEXT, "\\$&");

  const getHighlightedText = () => {
    if (!highlightWords || highlightWords.length === 0) return text;

    const escapedHighlightWords = highlightWords.map(escapeRegExp);
    const parts = text.split(
      new RegExp(`(${escapedHighlightWords.join("|")})`, "gi")
    );

    return parts.map((part, index) => {
      const highlightIndex = highlightWords.findIndex(
        (word) => word.toLowerCase() === part.toLowerCase()
      );

      if (highlightIndex !== -1) {
        const colorClass =
          highlightColors[highlightIndex] || "text-primary-100";
        return (
          <span
            key={`${part}_${index}`}
            className={cn(colorClass, { "font-semibold": bold })}
          >
            {part}
          </span>
        );
      }

      return <span key={`${part}_${index}`}>{part}</span>;
    });
  };

  return (
    <Typography
      tag={tag}
      className={cn("md:max-w-full", customClass, {
        "text-primary-dark-200": isTextBlack,
        "text-grey-50": !isTextBlack,
        "text-4xl md:text-5xl font-light": heavy,
        "text-3xl font-light": medium,
        "text-2xl font-light": normal,
      })}
    >
      {getHighlightedText()}
    </Typography>
  );
};
