
import fs from "fs/promises";
import dotenv from "dotenv";

dotenv.config();

// ==================================
// CROP DISEASE DETECTION
// POST /api/ai/detect-disease
// ==================================
export const detectDisease = async (req, res) => {
  try {
    // Check uploaded image
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please upload a crop image."
      });
    }

    // Check AI API key
    if (!process.env.AI_API_KEY) {
      await fs.unlink(req.file.path).catch(() => {});

      return res.status(503).json({
        success: false,
        message: "AI service is not configured."
      });
    }

    // Read image and convert to Base64
    const imageBuffer = await fs.readFile(req.file.path);
    const base64Image = imageBuffer.toString("base64");

    // Detect image MIME type
    const mimeType = req.file.mimetype;

    // Send image to AI vision model
    const response = await fetch(
      "https://api.openai.com/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.AI_API_KEY}`
        },
        body: JSON.stringify({
          model: "gpt-4o-mini",
          messages: [
            {
              role: "system",
              content:
                "You are an agricultural plant health assistant. Analyze crop images for visible signs of disease, pest damage, or nutrient deficiency. Return a clear, cautious report with these sections: Crop Identification, Possible Disease or Problem, Visible Symptoms, Confidence (Low/Medium/High), Recommended Next Steps, and Prevention. If the image is unclear or no disease is visible, say so. Do not claim a definitive laboratory diagnosis or invent chemical dosages. Ask the farmer to consult a local agricultural expert for serious cases."
            },
            {
              role: "user",
              content: [
                {
                  type: "text",
                  text: "Analyze this crop image and provide a plant health report."
                },
                {
                  type: "image_url",
                  image_url: {
                    url: `data:${mimeType};base64,${base64Image}`
                  }
                }
              ]
            }
          ],
          max_tokens: 900,
          temperature: 0.3
        })
      }
    );

    const data = await response.json();

    // Remove temporary uploaded image
    await fs.unlink(req.file.path).catch(() => {});

    if (!response.ok) {
      console.error("Disease AI Error:", data);

      return res.status(502).json({
        success: false,
        message: "Could not analyze the crop image."
      });
    }

    const analysis = data.choices?.[0]?.message?.content;

    if (!analysis) {
      return res.status(502).json({
        success: false,
        message: "No disease analysis was returned."
      });
    }

    return res.status(200).json({
      success: true,
      message: "Crop image analyzed successfully.",
      analysis
    });

  } catch (error) {
    // Clean up uploaded file if an error occurs
    if (req.file?.path) {
      await fs.unlink(req.file.path).catch(() => {});
    }

    console.error("Disease Detection Error:", error);

    return res.status(500).json({
      success: false,
      message: "Disease detection failed."
    });
  }
};
