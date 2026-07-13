import { analyzeWithSarvam } from "./sarvamService";

export const analyzeData = async (
  text: string,
  url?: string
) => {

  const result = await analyzeWithSarvam(text, url);

  return result;

};