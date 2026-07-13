import { Request, Response } from "express";
import { analyzeWithSarvam } from "../services/sarvamService";
import { extractArticleText } from "../services/articleExtractor";

export async function analyzeController(
    req: Request,
    res: Response
) {
    try {
        const { text, url } = req.body;


        let content = text;

        if (!content && url) {
            content = await extractArticleText(url);
        }

        if (!content) {
            return res.status(400).json({
                error: "Text or URL is required"
            });
        }

        console.log("Received text:", text);
        console.log("Received url:", url);


        if (!text) {
            return res.status(400).json({
                error: "Text is required",
            });
        }

        const result = await analyzeWithSarvam(text, url);

        console.log("Sarvam response:", result);

        res.json({
            success: true,
            analysis: result,
        });

    } catch (error: any) {
        console.error("FULL ERROR:", error.response?.data || error.message || error);

        res.status(500).json({
            error: error.message,
        });
    }
}