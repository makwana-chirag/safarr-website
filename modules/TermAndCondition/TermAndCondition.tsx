import { HeaderTitle } from "modules/HeaderTitle";
import { headerTitles } from "utils/constant";
import { BulletPointCart } from "./components/BulletPointCart";
import { FaddedLine } from "modules/FaddedLine";
import { termAndCondition } from "./constant";

export const TermAndCondition = () => (
  <section className="flex flex-col pt-20 pb-14 m-0 border-0 relative  w-full">
    <div className="main-container flex flex-col pt-12 h-full  w-full">
      <HeaderTitle title={headerTitles.termsAndConditions} />
      <FaddedLine />
      <div className="flex-grow">
        <BulletPointCart
          title={termAndCondition.title}
          description={termAndCondition.description}
          points={termAndCondition.points}
        />
      </div>
    </div>
  </section>
);
