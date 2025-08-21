"use client";

import React from "react";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function RootNews({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<string>();
  const router = useRouter();

  useEffect(() => {
    const lang = localStorage.getItem("lang");
    if (lang) {
      setLang(lang);
    }
  }, []);

  return (
    <div className="w-full h-screen p-1 ">
      <div className="w-full h-full border-3 rounded-3xl bg-[#ECEEDF] flex flex-col">
        <header className=" py-4 px-4 lg:px-7 flex-none flex justify-between">
          <a href="/news" className="font-chela-one text-4xl lg:text-5xl">
            news.ai
          </a>
          <select
            onChange={(e) => {
              localStorage.setItem("lang", e.target.value);
              // router.refresh();
              window.location.reload();
            }}
          >
            {lang === "en" ? (
              <>
                <option value="en">English</option>
                <option value="tl">Filipino</option>
              </>
            ) : (
              <>
                <option value="tl">Filipino</option>
                <option value="en">English</option>
              </>
            )}
          </select>
        </header>
        {children}
      </div>
    </div>
  );
}
