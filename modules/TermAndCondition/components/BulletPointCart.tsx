import { Typography } from "components/Typography";
import Markdown from "markdown-to-jsx";
import { GrievanceData } from "../constant";

interface SubButtetPoints {
  id: number;
  text: string;
}

interface BulletPoints {
  text: string;
  id: number;
  subBulletPoints?: SubButtetPoints[];
}
interface SubPoints {
  id: number;
  text: string;
  bulletPoints?: BulletPoints[];
  pointDescription?: string;
  isGrivence?: boolean;
}

interface Points {
  id: number;
  text: string;
  subPoints?: SubPoints[];
  description?: string;
  bottomDescription?: string;
}

interface BulletPointCartProps {
  title: string;
  description: string;
  points: Points[];
}
export const BulletPointCart = ({
  description,
  points,
  title,
}: BulletPointCartProps) => (
  <div className="flex flex-col gap-4 text-left flex-1">
    <Typography
      tag="h3"
      className="font-semibold text-3xl leading-[42px] text-light-50"
    >
      {title}
    </Typography>
    <Typography
      tag="p"
      className="text-xl font-light leading-[30px] text-light-50 "
    >
      <Markdown
        options={{
          overrides: {
            p: {
              component: "p",
              props: { className: "text-light-50 mb-4 " },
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
        {description}
      </Markdown>
    </Typography>
    <ol className="ml-6 font-semibold text-2xl text-light-50">
      {points?.map((point) => (
        <li
          key={point.id}
          className={`${point.subPoints ? "list-decimal" : "list-disc"}`}
        >
          {point.text}
          <Typography
            tag="p"
            className="text-xl font-light leading-[30px] text-light-50"
          >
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
              {point.description ?? ""}
            </Markdown>
          </Typography>
          <ol className="ml-12 font-normal">
            {point.subPoints?.map((subPoint) => {
              const renderSubPointText = subPoint.text.trim() !== "";
              const subPointIsGrivence = subPoint.isGrivence;
              const hasColon = subPoint.text.includes(":");
              const [label, content] = hasColon
                ? subPoint.text.split(": ", 2)
                : [null, subPoint.text];

              return (
                <>
                  {renderSubPointText && (
                    <li
                      className="list-decimal text-light-50 leading-[30px] text-xl font-light"
                      key={subPoint.id}
                    >
                      {subPointIsGrivence ? (
                        <div>
                          <Typography className="my-0">
                            <strong className="font-semibold">
                              {GrievanceData.title}
                            </strong>
                            {GrievanceData.description}
                          </Typography>

                          <Typography className="my-0">
                            <strong className="font-semibold">
                              {GrievanceData.nameLabel}
                            </strong>
                            {GrievanceData.name}
                          </Typography>
                          <Typography className="my-0">
                            <strong className="font-semibold">
                              {GrievanceData.emailLabel}
                            </strong>
                            <a
                              href="mailto:connect@safarr.app"
                              className="text-blue-500 underline hover:text-blue-700"
                            >
                              {GrievanceData.email}
                            </a>
                          </Typography>
                          <Typography className="my-0">
                            <strong className="font-semibold">
                              {GrievanceData.phoneLabel}{" "}
                            </strong>
                            <a
                              href="tel:+919537669948"
                              className="text-blue-500 underline hover:text-blue-700"
                            >
                              {GrievanceData.phone}
                            </a>
                          </Typography>
                          <Typography className="my-0">
                            <strong className="font-semibold">
                              {GrievanceData.addressLabel}
                            </strong>
                            {GrievanceData.address}
                          </Typography>
                        </div>
                      ) : hasColon ? (
                        <>
                          <strong className="font-semibold">{label}: </strong>
                          {content}
                        </>
                      ) : (
                        <Typography
                          tag="p"
                          className="text-xl font-light leading-[30px] text-light-50"
                        >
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
                                  props: {
                                    className: "list-decimal pl-6 mb-4",
                                  },
                                },
                                li: {
                                  component: "li",
                                  props: { className: "mb-2" },
                                },
                              },
                            }}
                          >
                            {content}
                          </Markdown>
                        </Typography>
                      )}
                    </li>
                  )}

                  <ul className="ml-12 font-normal">
                    {subPoint?.bulletPoints?.map((bulletPoints) => {
                      const { text, id } = bulletPoints;

                      return (
                        <li
                          className="list-disc text-light-50 leading-[30px] text-xl font-light"
                          key={id}
                        >
                          {text}
                          <ul className="ml-12 font-normal">
                            {bulletPoints?.subBulletPoints?.map(
                              ({ id, text }) => {
                                return (
                                  <li
                                    className="list-disc text-light-50 leading-[30px] text-xl font-light"
                                    key={id}
                                  >
                                    {text}
                                  </li>
                                );
                              }
                            )}
                          </ul>
                        </li>
                      );
                    })}
                  </ul>

                  {subPoint?.pointDescription && (
                    <p className="text-light-50 font-light text-xl">
                      {subPoint.pointDescription}
                    </p>
                  )}
                </>
              );
            })}
          </ol>

          <Typography
            tag="p"
            className="text-xl font-light leading-[30px] text-light-50"
          >
            {point.bottomDescription}
          </Typography>
        </li>
      ))}
    </ol>
  </div>
);
