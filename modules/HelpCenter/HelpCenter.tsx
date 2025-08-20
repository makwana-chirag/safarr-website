import { HeaderTitle } from "modules/HeaderTitle";
import { ChangeEvent, useState, useEffect, useRef } from "react";
import { headerTitles, noResults } from "utils/constant";
import { helpCenter } from "./constant";
import "./helpCenter.scss";
import { Typography } from "components/Typography";
import { Transition } from "components/Transition";
import { DIRECTION_VARIANTS } from "utils/animation";
import { DetailCard } from "components/DetailCard";
import classNames from "classnames";
import { FaddedLine } from "modules/FaddedLine";

export const HelpCenter = () => {
  const [selectedQuestionIndex, setSelectedQuestionIndex] = useState<
    number | null
  >(null);
  const [selectedTagId, setSelectedTagId] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");

  const FAQListRef = useRef<HTMLDivElement | null>(null);
  const detailSectionRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (helpCenter.questionAndAnswer.length > 0) {
      setSelectedQuestionIndex(helpCenter.questionAndAnswer[0].id);
    }
  }, []);

  const scrollToElement = (element: HTMLElement | null) => {
    if (element && window.innerWidth <= 768) {
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = window.scrollY + elementPosition - 120;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  const handleReasonClick = (id: number) => {
    setSelectedQuestionIndex(id);
    scrollToElement(detailSectionRef.current);
  };

  const handleTagClick = (tagId: number) => {
    setSelectedTagId(tagId);
    setSearchQuery("");
    const firstItem = helpCenter.questionAndAnswer.find(
      (item) => item.tagId === tagId
    );
    if (firstItem) {
      setSelectedQuestionIndex(firstItem.id);
    }

    scrollToElement(FAQListRef.current);
  };

  const handleSearchChange = (e: ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  const filteredQuestions = helpCenter.questionAndAnswer.filter(
    (item) =>
      item.tagId === selectedTagId &&
      item.question.toLowerCase().includes(searchQuery.toLowerCase())
  );

  useEffect(() => {
    if (searchQuery && filteredQuestions.length > 0) {
      setSelectedQuestionIndex(filteredQuestions[0].id);
    } else if (filteredQuestions.length === 0) {
      setSelectedQuestionIndex(-1);
    }
  }, [searchQuery, selectedTagId]);

  return (
    <section className="flex flex-col pt-20 lg:pb-14 pb-0 m-0 border-0 relative lg:max-w-[1060px] mx-7">
      <div className="flex flex-col md:pb-12 pb-0 pt-5 gap-12 justify-center items-center">
        <div className="w-full">
          <HeaderTitle title={headerTitles.support} />
          <FaddedLine />
        </div>
        <div
          className={classNames(
            "grid gap-4",
            "xl:grid-cols-4",
            "lg:grid-cols-2",
            "grid-cols-1"
          )}
        >
          {helpCenter.tags.map(({ tagName, icon, id }) => (
            <button
              key={id}
              onClick={() => handleTagClick(id)}
              className={classNames(
                "flex !justify-start md:justify-center items-start gap-2 tag-btn p-4",
                selectedTagId === id && "!border-[2px] !border-light-50"
              )}
            >
              <img
                src={icon}
                className="md:h-full w-auto h-[30px]"
                alt={`${tagName} icon`}
              />
              {tagName}
            </button>
          ))}
        </div>

        <div className="flex flex-col justify-center items-center">
          <h2
            className="md:text-[28px] text-2xl text-center !mt-0 font-semibold text-light-50 leading-[42px] mb-[18.76px]"
            ref={FAQListRef}
          >
            {helpCenter.subText}
          </h2>
          <div className="relative flex justify-start items-center">
            <img
              className="absolute pl-5"
              src="images/helpCenter/search.svg"
              alt="search icon"
            />
            <input
              className="p-5 pl-12 bg-transparent text-light-50 border rounded-[40px] lg:w-[400px] h-[64px] border-light-50 focus:border-2 focus:outline-none"
              placeholder="Search your question here..."
              value={searchQuery}
              onChange={handleSearchChange}
            />
            {searchQuery && (
              <button
                type="button"
                className="absolute right-4 flex items-center justify-center w-5 h-5 text-light-50 bg-transparent focus:outline-none"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedQuestionIndex(1);
                }}
              >
                X
              </button>
            )}
          </div>
        </div>
        <div className="h-auto mb-24 flex flex-col items-center lg:items-start  lg:flex-row gap-[40px] w-full">
          <div
            className={classNames(
              "w-full flex-1",
              filteredQuestions.length > 0 ? "max-w-[400px]" : ""
            )}
          >
            {filteredQuestions.length > 0 ? (
              <ol className="flex flex-col justify-between gap-4">
                {filteredQuestions.map(({ question, id }) => (
                  <button
                    key={id}
                    onClick={() => handleReasonClick(id)}
                    className="bg-transparent"
                  >
                    <li
                      key={id}
                      className={classNames(
                        "cursor-pointer border rounded-xl md:py-5 md:px-6 py-2 px-3 gap-4 progressive-border transition-all justify-between flex items-center",
                        selectedQuestionIndex === id
                          ? "border !border-light-50 bg-light-50"
                          : "!border-grey-100"
                      )}
                    >
                      <Typography
                        tag="span"
                        className={classNames(
                          "font-semibold text-start md:text-base text-sm md:leading-[24px]",
                          selectedQuestionIndex === id
                            ? "text-dark-50"
                            : "text-light-50"
                        )}
                      >
                        {question}
                      </Typography>
                      <img
                        src="images/helpCenter/arrow.svg"
                        className={classNames(
                          selectedQuestionIndex === id && "invisible"
                        )}
                        alt="arrow"
                      />
                    </li>
                  </button>
                ))}
              </ol>
            ) : (
              <div className="flex justify-center items-center">
                <Typography
                  tag="span"
                  className="text-light-50 font-semibold justify-center  text-2xl text-center mt-10"
                >
                  {noResults}
                </Typography>
              </div>
            )}
          </div>
          {selectedQuestionIndex !== -1 && (
            <div ref={detailSectionRef}>
              <Transition
                variants={DIRECTION_VARIANTS.FROM_LEFT}
                transition={{
                  delay: 0.3,
                  duration: 0.2,
                }}
                className="h-full"
              >
                <DetailCard
                  {...helpCenter.questionAndAnswer.find(
                    (item) => item.id === selectedQuestionIndex
                  )}
                />
              </Transition>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
