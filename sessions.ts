import Anthropic from "@anthropic-ai/sdk";
import "dotenv/config";


const client = new Anthropic({
    apiKey: process.env.ANTHROPIC_API_KEY
});

/*
  Agent Id =  agent_01CzTLdwtMgU1Y9N3h2WTb3M
*/


// const agent = await client.beta.agents.create({
//   name: "Coding Assistant",
//   model: "claude-opus-5-5",
//   system: "You are a helpful coding assistant. Write clean, well-documented code.",
//   tools: [
//     {
//       type: "agent_toolset_20260401",
//       configs: [
//         { name: "web_search", enabled: false },
//         { name: "web_fetch", enabled: false }
//       ]
//     }
//   ]
// });

// console.log(`Agent ID: ${agent.id}, version: ${agent.version}`);

/*
  Environment Id =  env_01C9xkDiunb6GNkQzj9UJ82m
*/

// const environment = await client.beta.environments.create({
//   name: "quickstart-env",
//   config: {
//     type: "cloud",
//     networking: { type: "limited", allow_package_managers: true }
//   }
// });

// console.log(`Environment ID: ${environment.id}`);

// const session = await client.beta.sessions.create({
//   agent: agent.id,
//   environment_id: environment.id,
//   title: "Quickstart session"
// });

/*
  Session Id =  sesn_01212eMjkKETw444zwKbysvU
*/
// console.log(`Session ID: ${session.id}`);

const stream = await client.beta.sessions.events.stream("sesn_01212eMjkKETw444zwKbysvU");

// Send the user message after the stream opens
await client.beta.sessions.events.send("sesn_01212eMjkKETw444zwKbysvU", {
  events: [
    {
      type: "user.message",
      content: [
        {
          type: "text",
          text: "Create a Python script that generates the first 20 Fibonacci numbers and saves them to fibonacci.txt"
        }
      ]
    }
  ]
});

// Process streaming events
loop: for await (const event of stream) {
  switch (event.type) {
    case "agent.message":
      for (const block of event.content) {
        if (block.type === "text") {
          process.stdout.write(block.text);
        }
      }
      break;
    case "agent.tool_use":
      console.log(`\n[Using tool: ${event.name}]`);
      break;
    case "session.status_idle":
      console.log("\n\nAgent finished.");
      break loop;
  }
}