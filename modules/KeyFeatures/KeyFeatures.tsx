import { keyFeaturesData } from "./constant";
import { Transition } from "components/Transition";
import { DIRECTION_VARIANTS } from "utils/animation";
import { KeyFeatureSections } from "./components/KeyFeatureSections";
import { HeaderTitle } from "modules/HeaderTitle";
import { headerTitles } from "utils/constant";
import { FaddedLine } from "modules/FaddedLine";

export const KeyFeatures = () => (
  <div className="flex flex-col overflow-hidden">
    <HeaderTitle title={headerTitles.keyFeatures} />
    <FaddedLine className="md:mb-14 mb-3" />
    <section className="flex overflow-hidden flex-col justify-center bg-primary-light lg:w-[1060px]">
      {keyFeaturesData.map(
        ({
          id,
          imgUrl,
          subTitle,
          title,
          description,
          titleColorClass,
        }: {
          id: number;
          title: string;
          titleColorClass: string;
          description: string;
          imgUrl: string;
          subTitle: string;
        }) => (
          <Transition
            key={id}
            variants={
              id % 2 === 0
                ? DIRECTION_VARIANTS.FROM_RIGHT
                : DIRECTION_VARIANTS.FROM_LEFT
            }
            transition={{
              delay: 0.3,
              duration: 0.2,
            }}
          >
            <KeyFeatureSections
              description={description}
              title={title}
              subTitle={subTitle}
              id={id}
              imgUrl={imgUrl}
              titleColorClass={titleColorClass}
            />
          </Transition>
        )
      )}
    </section>
  </div>
);
