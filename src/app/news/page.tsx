"use client";

import { useEffect, useState, useRef } from "react";
import api from "../(lib)/(request)/axios";
import axios from "axios";

interface News {
  id: number;
  source: string;
  title: string;
  content: string;
  category: string;
  published_at: string;
  image_url: string;
}

interface Conversion {
  (dateTime: string): string;
}

const convertUTCtoPHT: Conversion = function (dateTime) {
  const date = new Date(dateTime);

  return date.toLocaleString("en-PH", {
    timeZone: "Asia/Manila",
    year: "numeric",
    month: "long",
    day: "2-digit",
  });
};

export default function Home() {
  const [news, setNews] = useState<News[]>();
  const [next, setNext] = useState<string | undefined>();
  const [prev, setPrev] = useState<string | undefined>();
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  function scrollToTop() {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }
  }

  useEffect(() => {
    async function fetchNews() {
      try {
        const response = await api.get("news/");
        if (response) {
          setNews(response.data.results);
          setNext(response.data.next);
          setPrev(response.data.previous);
        }
      } catch (e) {
        console.error(e);
      }
    }
    fetchNews();
  }, []);

  return (
    <div
      ref={scrollContainerRef}
      className="flex-1 px-4 lg:px-7 overflow-y-scroll"
    >
      <div className="gap-1 lg:gap-4 columns-1 md:columns-2 lg:columns-3 xl:columns-4">
        {news?.map((article, index) => {
          return (
            <a
              key={index}
              className=" bg-[#BBDCE5]/60 rounded-2xl p-2 lg:p-4 flex flex-col items-center mb-2 lg:mb-4 break-inside-avoid"
              href={`/news/${article.id}`}
            >
              {article.image_url ? (
                <img
                  src={article.image_url}
                  alt=""
                  className="w-full h-[200px] rounded-2xl lg:mb-4"
                />
              ) : (
                <img
                  src="/newspaper-folded.png"
                  className=" h-[200px] rounded-2xl"
                />
              )}
              <div className="flex flex-col items-center">
                <p className="font-amaranth text-base lg:text-3xl text-center">
                  {article.title}
                </p>
                <p className="text-xs lg:text-base">
                  {convertUTCtoPHT(article.published_at)}
                </p>
              </div>
            </a>
          );
        })}
      </div>
      <div className="w-full flex justify-center py-5 lg:py-10 gap-6">
        {prev && (
          <button
            className=" cursor-pointer border rounded-2xl px-3 py-1.5 hover:bg-[#BBDCE5]"
            onClick={async () => {
              try {
                if (prev) {
                  const response = await axios.get(prev);

                  if (response) {
                    setNews(response.data.results);
                    setNext(response.data.next);
                    setPrev(response.data.previous);
                    scrollToTop();
                  }
                }
              } catch (error) {
                console.error(error);
              }
            }}
          >
            Previous
          </button>
        )}
        {next && (
          <button
            className=" cursor-pointer border rounded-2xl px-3 py-1.5 hover:bg-[#D9C4B0]"
            onClick={async () => {
              try {
                if (next) {
                  const response = await axios.get(next);

                  if (response) {
                    setNews(response.data.results);
                    setNext(response.data.next);
                    setPrev(response.data.previous);
                    scrollToTop();
                  }
                }
              } catch (error) {
                console.error(error);
              }
            }}
          >
            Next
          </button>
        )}
      </div>
    </div>
  );
}
