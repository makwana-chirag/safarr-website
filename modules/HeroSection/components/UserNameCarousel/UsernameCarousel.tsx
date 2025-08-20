import { Typography } from "components/Typography";
import "./userNameCarousel.scss";
import { usernameDetails, usernames } from "./constant";
import { useLoaderData } from "@remix-run/react";
import { FaddedLine } from "modules/FaddedLine";

export const UsernameCarousel = () => {
  const data = useLoaderData();
  let userNamesData: string[] = data?.data?.data?.username || [];

  const numberOfRows = 3;
  const minItemsPerRow = 15;
  const totalRequired = numberOfRows * minItemsPerRow;

  if (userNamesData.length === 0) {
    userNamesData = usernames;
  }

  const uniqueUserNames = userNamesData.slice(0, totalRequired);

  while (uniqueUserNames.length < totalRequired) {
    uniqueUserNames.push(...userNamesData);
  }

  const finalUserNames = uniqueUserNames.slice(0, totalRequired);

  const rows: string[][] = Array.from({ length: numberOfRows }, (_, rowIndex) =>
    finalUserNames.slice(
      rowIndex * minItemsPerRow,
      (rowIndex + 1) * minItemsPerRow
    )
  );

  const generateRowKey = (row: string[]) => row.join("-");
  console.log(data?.data?.data,"count");
  return (
    <section className="main-carosel-container">
      <div className="username-container">
        <Typography tag="span" className="username-count">
          {`${data?.data?.data?.count || 0} ${
            data?.data?.data?.count ? "+" : ""
          }`}
        </Typography>
        <Typography tag="span" className="uesrname-subtext">
          {usernameDetails.subText}
        </Typography>
      </div>
      <FaddedLine className="horizontal-line" />

      <div className="h-[100px] md:h-[120px] justify-center vertical-line">
        <span className="line" />
      </div>
      <div className="carousel-container w-full md:w-[calc(100vw - 2rem)] lg:w-[35%] overflow-hidden">
        {rows.map((row, rowIndex) => (
          <div
            key={generateRowKey(row)}
            className={`carousel-scroll row-${rowIndex}`}
          >
            <div className="carousel-items">
              {row.map((user) => (
                <div key={user} className="carousel-item">
                  {user}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
