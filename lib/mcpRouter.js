import { getWeather } from "@/tools/weather.js";
import { handleDatabase } from "@/tools/database.js";

export async function route(instruction) {
  try {
    const tool = instruction?.tool || "none";
    const params = instruction?.params || {};

    // WEATHER TOOL
    if (tool === "weather") {
      const res = await getWeather(params);
      return res?.text || "Weather information unavailable.";
    }

    // DATABASE TOOL
    if (tool === "database") {
      const res = await handleDatabase(params);
      return res?.text || "Database operation completed.";
    }

    // NO TOOL SELECTED BY LLM
    if (tool === "none") {
      return (
        params?.answer || "I don’t have enough information to answer that."
      );
    }

    // FALLBACK
    return "Unable to process the instruction.";
  } catch (error) {
    return "An internal routing error occurred.";
  }
}
