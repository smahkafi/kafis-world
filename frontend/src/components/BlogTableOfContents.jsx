"use client";

import { useEffect, useState } from "react";

export default function BlogTableOfContents({ items = [] }) {
  const [activeId, setActiveId] = useState(items[0]?.id || "");

  useEffect(() => {
    if (!items.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries.find((entry) => entry.isIntersecting);

        if (visibleEntry?.target?.id) {
          setActiveId(visibleEntry.target.id);
        }
      },
      {
        root: null,
        rootMargin: "-120px 0px -60% 0px",
        threshold: 0.1,
      }
    );

    items.forEach((item) => {
      const element = document.getElementById(item.id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, [items]);

  const handleClick = (e, id) => {
    e.preventDefault();

    const element = document.getElementById(id);
    if (!element) return;

    element.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  if (!items.length) return null;

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 shadow-xl shadow-black/10">
      <h3 className="text-sm font-semibold text-white">Table of contents</h3>

      <div className="my-5 h-px bg-slate-800" />

      <ol className="space-y-4 text-sm leading-6">
        {items.map((item, index) => {
          const isActive = activeId === item.id;

          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                onClick={(e) => handleClick(e, item.id)}
                className={`block rounded-lg px-2 py-1 transition ${
                  isActive
                    ? "bg-blue-500/10 text-blue-300"
                    : "text-slate-400 hover:bg-slate-800/70 hover:text-white"
                }`}
              >
                {index + 1}. {item.title}
              </a>
            </li>
          );
        })}
      </ol>
    </div>
  );
}