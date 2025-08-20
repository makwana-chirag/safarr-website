import { Typography } from "components/Typography";
import "./keyFeatureSection.scss";
interface KeyFeatureSectionsProps {
  id: number;
  imgUrl: string;
  title: string;
  titleColorClass: string;
  subTitle: string;
  description: string;
}
export const KeyFeatureSections = ({
  description,
  id,
  imgUrl,
  title,
  subTitle,
  titleColorClass,
}: KeyFeatureSectionsProps) => {
  const isOdd = id % 2 === 1;

  return (
    <div
      className={`w-full max-w-screen-sm md:max-w-screen-md lg:max-w-screen-lg flex flex-col justify-center items-center lg:flex-row p-4 md:p-6 md:gap-3 gap-2 ${
        isOdd ? "lg:flex-row-reverse" : ""
      }`}
    >
      <div className="flex flex-col gap-2 text-left flex-1 justify-start items-center lg:items-center w-full max-w-[762px]">
        <Typography
          tag="span"
          className="font-medium text-xl md:text-3xl text-grey-100 text-center lg:text-left"
        >
          {subTitle}
        </Typography>
        <Typography
          tag="span"
          className={`text-2xl md:text-5xl font-semibold text-center lg:text-left ${titleColorClass}`}
        >
          {title}
        </Typography>
        <Typography
          tag="p"
          className="font-light md:!my-4 !my-0 text-base md:text-xl leading-[20px]  lg:text-center text-left whitespace-pre-line text-grey-50"
        >
          {description}
        </Typography>
      </div>
      <div className="relative image-container flex-none h-auto w-full max-w-[250px] md:h-[331px] md:max-w-[300px] mt-4 lg:mt-0">
        <img
          src={imgUrl}
          alt={title}
          className="w-full h-full object-contain rounded-lg"
        />
      </div>
    </div>
  );
};
