import axios from "axios";
import { Readability } from "@mozilla/readability";
import { JSDOM } from "jsdom";

export async function extractArticleText(url: string) {

  const response = await axios.get(url, {
    headers: {
      "User-Agent": "Mozilla/5.0"
    }
  });

  const dom = new JSDOM(response.data, {
    url
  });

  const article = new Readability(dom.window.document)
    .parse();

  if (!article?.textContent) {
    throw new Error("Could not extract article text");
  }

  return article.textContent;
}