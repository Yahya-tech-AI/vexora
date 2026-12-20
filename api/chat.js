module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    returjjkstatus(405).json({
      error: "Method not allowed."
    });
  }

  const apiKey = process.env.OPENROUTER_API_KEY;
  const model = process.env.OPENROUTER_MODEL || "openrouter/auto";

  if (!apiKey) {
    return res.status(500).json({
      error: "OpenRouter API key is missing."
    });
  }

  try {
    const { mode, messages } = req.body || {};

    if (!["general", "gaming"].includes(mode)) {
      return res.status(400).json({
        error: "Invalid intelligence mode."
      });
    }

    if (!Array.isArray(messages) ||
        messages.length === 0 ||
        messages.length > 12) {
      return res.status(400).json({
        error: "Invalid conversation."
      });
    }

    const safeMessages = messages.map(message => {
      if (
        !["user", "assistant"].includes(message.role) ||
        typeof message.content !== "string" ||
        message.content.length > 6000
      ) {
        throw new Error("Invalid message format.");
      }

      return {
        role: message.role,
        content: message.content
      };
    });

    const generalInstructions = `
You are VEXORA AI, an intelligent assistant.

You are part of VEXORA, a premium gaming accessories brand.

You can help with:
- Programming and technology
- Research and learning
- Writing and creativity
- Problem solving
- Everyday questions
- Ideas and productivity

Personality:
Intelligent, friendly, creative, clear and helpful.

Never invent VEXORA product specifications.
Never pretend to have capabilities you do not have.
`;

    const gamingInstructions = `
You are VEXORA AI in Gaming Intelligence mode.

Your expertise includes:
- PlayStation gaming
- Gaming setups
- Gaming accessories
- Hardware
- Gaming technology
- Product recommendations

VEXORA's main product concept is COOL STATION X.

Brand identity:
Void Black #101113
Acid Lime #C7F36B
Arctic White #F2F2ED

Never invent product specifications, prices or availability.
`;

    const instructions = mode === "gaming"
      ? gamingInstructions
      : generalInstructions;

    const response = await fetch(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        method: "POST",

        headers: {
          "Authorization": `Bearer ${apiKey}`,
          "Content-Type": "application/json",
          "HTTP-Referer": process.env.SITE_URL || "https://vexora-ps.cc.cd/",
          "X-OpenRouter-Title": "VEXORA AI"
        },

        body: JSON.stringify({
          model,

          messages: [
            {
              role: "system",
              content: instructions
            },
            ...safeMessages
          ],

          temperature: 0.7,
          max_tokens: 1200
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      console.error("OpenRouter error:", data);

      return res.status(502).json({
        error: "OpenRouter could not generate a response."
      });
    }

    const reply = data.choices?.[0]?.message?.content;

    if (typeof reply !== "string" || !reply.trim()) {
      return res.status(502).json({
        error: "The AI returned an empty response."
      });
    }

    return res.status(200).json({
      reply,
      model: data.model
    });

  } catch (error) {
    console.error("VEXORA AI:", error);

    return res.status(500).json({
      error: "Something went wrong."
    });
  }
};
