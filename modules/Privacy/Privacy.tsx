import { HeaderTitle } from "modules/HeaderTitle";
import { headerTitles } from "utils/constant";
import { privacyValues } from "./constant";
import { BulletPointCart } from "modules/TermAndCondition/components/BulletPointCart";
import { FaddedLine } from "modules/FaddedLine";

export const Privacy = () => (
  <section className="flex flex-col pt-20 pb-14 m-0 border-0 relativer w-full ">
    <div className="main-container flex flex-col pt-12 h-full w-full">
      <HeaderTitle title={headerTitles.privacyPolicy} />
      <FaddedLine />
      <div className="flex-grow">
        <BulletPointCart
          title={privacyValues.title}
          description={privacyValues.description}
          points={privacyValues.points}
        />
      </div>
    </div>
  </section>
);
