import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

export async function analyzeText(
  text: string,
  url?: string
) {
  const response = await API.post("/analyze", {
    text,
    url,
  });

  return response.data;
}