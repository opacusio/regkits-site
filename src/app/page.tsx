import type { Metadata } from "next";
import CheckerApp from "@/components/CheckerApp";
import { HREFLANG_HOME } from "@/config";

/**
 * English locale (default). The hreflang cluster below covers all eight
 * checker locales; every page in the cluster repeats the same set.
 *
 * Visitors whose browser language matches one of the locales (and who have
 * not picked a language themselves — that choice is remembered in
 * localStorage "regkits.lang") are redirected to their locale route before
 * this page renders.
 */
export const metadata: Metadata = {
  alternates: {
    canonical: "/",
    languages: HREFLANG_HOME,
  },
};

const LANG_GATE = `(function(){try{
var P={"ru":"/ru/","vi":"/vi/","ko":"/ko/","ja":"/ja/","id":"/id/","es":"/es/","pt":"/pt/"};
var s=localStorage.getItem("regkits.lang");
if(s&&s!=="en"&&P[s])location.replace(P[s]);return;
var l=(navigator.language||"en").toLowerCase();
var codes=["ru","vi","ko","ja","id","es","pt"];
for(var i=0;i<codes.length;i++){if(l.indexOf(codes[i])===0){localStorage.setItem("regkits.lang",codes[i]);location.replace(P[codes[i]]);return;}}
}catch(e){}})();`;

export default function Home() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: LANG_GATE }} />
      <CheckerApp initialLang="en" />
    </>
  );
}
