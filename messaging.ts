import Anthropic from "@anthropic-ai/sdk";
import "dotenv/config";


const client = new Anthropic({
    apiKey: process.env.ANTHROPIC_API_KEY
});

const betaMessage = await client.beta.messages.create({
  max_tokens: 1024,
  system: "You are a system and provide answer in Urdu lang.",
  messages: [{ content: "Hello, world", role: "user" }],
  model: "claude-opus-5-5"
});

console.log(betaMessage.id);
console.log(betaMessage.content);
console.log(betaMessage.usage);