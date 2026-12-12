import type { Metadata } from "next";
import CheckerApp from "@/components/CheckerApp";

/**
 * English locale (default). The hreflang cluster below covers the three
 * checker locales; every page in the cluster repeats the same set.
 *
 * Visitors whose browser language is RU/VI (and who have not picked a language
 * themselves — that choice is remembered in localStorage "regkits.lang") are
 * redirected to /ru/ or /vi/ before this page renders.
 */
export const metadata: Metadata = {
  alternates: {
    canonical: "/",
    languages: { en: "/", ru: "/ru", vi: "/vi", "x-default": "/" },
  },
};

const LANG_GATE = `(function(){try{
var s=localStorage.getItem("regkits.lang");
if(s){if(s!=="en")location.replace("/"+s+"/");return;}
var l=(navigator.language||"en").toLowerCase();
if(l.indexOf("ru")===0){localStorage.setItem("regkits.lang","ru");location.replace("/ru/");}
else if(l.indexOf("vi")===0){localStorage.setItem("regkits.lang","vi");location.replace("/vi/");}
}catch(e){}})();`;

export default function Home() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: LANG_GATE }} />
      <CheckerApp initialLang="en" />
    </>
  );
}
