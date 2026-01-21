import { GoogleGenAI, Type } from "@google/genai";

const getAI = () => {
    if (!process.env.API_KEY) {
        throw new Error("API Key not found");
    }
    return new GoogleGenAI({ apiKey: process.env.API_KEY });
};

export const generateAIPassphrases = async (theme: string): Promise<string> => {
    const ai = getAI();
    
    // Schema to ensure we get a clean string back
    const responseSchema = {
        type: Type.OBJECT,
        properties: {
            passphrase: {
                type: Type.STRING,
                description: "A secure, memorable passphrase consisting of 4-6 random words connected by hyphens or symbols.",
            },
            complexity: { type: Type.STRING }
        },
        required: ["passphrase"]
    };

    try {
        const prompt = `Generate a high-entropy, cryptographically strong but memorable passphrase based loosely on the theme: "${theme}". 
        
        Rules:
        1. Use the 'Diceware' concept (4-6 random complex words).
        2. Words must be separated by random symbols (e.g. -, !, #, .).
        3. Capitalize random letters.
        4. Include at least 2 numbers inserted randomly.
        5. Do NOT include personal information.
        6. Make it look like a secure system generated it, but using words related to the theme.
        
        Example Theme: Space
        Example Output: Orbit-Galactic9-Nebula#Void2`;

        const response = await ai.models.generateContent({
            model: 'gemini-3-flash-preview',
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: responseSchema,
                temperature: 0.8, // Slightly high for randomness
            }
        });

        const json = JSON.parse(response.text || "{}");
        return json.passphrase || "Error-Generating-Passphrase-123";
    } catch (error) {
        console.error("Gemini Generation Error:", error);
        throw error;
    }
};