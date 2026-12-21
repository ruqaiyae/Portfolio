"use client";
// Adds a tiny script to the very first HTML the server sends. It runs before
// the page is drawn: if the visitor chose dark mode last time, it switches
// dark mode on straight away, so the page never flashes light first.
//
// useServerInsertedHTML places the script outside React's own rendering,
// which avoids a React warning about <script> tags inside components.

import { useServerInsertedHTML } from "next/navigation";
import { useRef } from "react";

const themeScript = `(function(){try{if(localStorage.getItem("theme")==="dark")document.documentElement.classList.add("dark")}catch(e){}})()`;

export function ThemeScript() {
  const inserted = useRef(false); // only add the script once per page load
  useServerInsertedHTML(() => {
    if (inserted.current) return null;
    inserted.current = true;
    return <script dangerouslySetInnerHTML={{ __html: themeScript }} />;
  });
  return null; // nothing to show on the page itself
}
