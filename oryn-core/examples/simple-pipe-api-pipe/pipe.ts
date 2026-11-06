import { z } from "zod";
import { streamText } from "ai";
import { ollama } from "ollama-ai-provider";
import { queryOryn } from "https://raw.githubusercontent.com/oryn-ai/oryn/deno-thru-cli/oryn-js/main.ts";

const simpleOllamaChat = async () => {
  console.log(
    "starting simple ollama chat. make sure to run `ollama run nemotron-mini:4b-instruct-q4_k_m` before running this script."
  );
  const provider = ollama("nemotron-mini:4b-instruct-q4_k_m");

  while (true) {
    try {
      // query last 1 min of oryn
      const oryn = await queryOryn({
        content_type: "all",
        limit: 10,
        start_time: new Date(Date.now() - 60000).toISOString(),
        end_time: new Date().toISOString(),
      });
      console.log(
        "got some oryn data of length:",
        oryn.data.length
      );

      const conversation: { role: string; content: string }[] = [
        {
          role: "user",
          content:
            "what did i do in the last minute? here is the oryn data: " +
            JSON.stringify(oryn),
        },
      ];

      const { textStream } = await streamText({
        model: provider,
        messages: conversation,
        maxToolRoundtrips: 3,
      });

      process.stdout.write("ai: ");
      for await (const chunk of textStream) {
        process.stdout.write(chunk);
      }
      console.log(); // new line after the complete response
    } catch (error) {
      console.error("error in ollama chat:", error);
    }
  }
};

const main = async () => {
  await simpleOllamaChat();
};

main();
