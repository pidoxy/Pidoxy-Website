import { Bodoni_Moda, Figtree } from "next/font/google";

// The typefaces of the Writing section only; the rest of the site keeps its own.
// Not preloaded: Next would add the preload to every page, not just articles.
const display = Bodoni_Moda({ subsets: ["latin"], display: "swap", preload: false, variable: "--article-display", axes: ["opsz"] });
const text = Figtree({ subsets: ["latin"], display: "swap", preload: false, variable: "--article-text" });

export const articleFonts = `${display.variable} ${text.variable}`;
