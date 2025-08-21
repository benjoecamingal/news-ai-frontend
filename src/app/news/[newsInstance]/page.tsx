"use client";

import { use, useEffect, useState } from "react";
import api from "@/app/(lib)/(request)/axios";

interface News {
  id: number;
  source: string;
  title: string;
  content: string;
  category: string;
  url: string;
  published_at: string;
  image_url: string;
  summary: string;
}

interface Conversion {
  (dateTime: string | undefined): string;
}

const convertUTCtoPHT: Conversion = function (dateTime) {
  if (dateTime) {
    const date = new Date(dateTime);

    return date.toLocaleString("en-PH", {
      timeZone: "Asia/Manila",
      year: "numeric",
      month: "long",
      day: "2-digit",
    });
  }
  return "";
};

export default function News({
  params,
}: {
  params: Promise<{ newsInstance: string }>;
}) {
  const { newsInstance } = use(params);
  const [news, setNews] = useState<News>();

  useEffect(() => {
    const lang = localStorage.getItem("lang");
    async function fetchNews() {
      try {
        const response = await api.get(
          `news/${newsInstance}/summarize?lang=${lang}`
        );

        if (response) {
          setNews(response.data);
        }
      } catch (e) {
        console.error(e);
      }
    }
    fetchNews();
  }, []);

  return (
    <div className="flex-1 h-full w-full flex flex-col md:flex-row p-5 items-center overflow-y-auto">
      {news ? (
        <>
          {" "}
          <div className="flex flex-col items-center md:flex-1">
            {news?.image_url ? (
              <img
                src={news?.image_url}
                alt=""
                className=" h-[150px] md:h-[200px] rounded-2xl lg:mb-4 "
              />
            ) : (
              <img
                src="/newspaper-folded.png"
                className="  h-[150px] md:h-[200px] w-fit rounded-2xl"
              />
            )}
          </div>
          <div className="flex flex-col items-center md:flex-1 lg:flex-2">
            <p className="font-amaranth text-base lg:text-3xl text-center mb-3">
              {news?.title}
              <span className="font-dm-sans text-xs font-bold">
                {" "}
                by {news?.source}
              </span>
            </p>
            <ul className="list-disc list-inside space-y-2 pl-5 mb-3">
              {news?.summary.split("\n").map((point, index) => (
                <li className="text-gray-700" key={index}>
                  {point.replace("-", "")}
                </li>
              ))}
            </ul>

            <p className="font-dm-sans text-sm mb-3">
              For more info about the news. Visit{" "}
              <span>
                {" "}
                <a
                  href={news?.url}
                  target="_blank"
                  className="underline text-blue-600"
                  rel="noopener noreferrer"
                >
                  {news?.url}
                </a>
              </span>
            </p>
            <p className="font-dm-sans text-xs">
              {convertUTCtoPHT(news?.published_at)}
            </p>
          </div>
        </>
      ) : (
        <p className="m-auto text-3xl font-semibold">Please Wait...</p>
      )}
    </div>
  );
}
