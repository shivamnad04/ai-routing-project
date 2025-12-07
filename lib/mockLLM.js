function askLLMForRouting(query) {
  const q = query.toLowerCase();

  // Weather intent
  const weatherMatch = q.match(/weather in ([a-zA-Z\s]+)/i);
  if (weatherMatch) {
    return { tool: "weather", params: { city: weatherMatch[1].trim() } };
  }

  // Database intents
  const ordersMatch = q.match(
    /orders (?:over|above|greater than) \$?(\d+(?:\.\d+)?)/i
  );
  if (ordersMatch) {
    return {
      tool: "database",
      params: { type: "orders_over", amount: parseFloat(ordersMatch[1]) },
    };
  }

  if (
    q.includes("joined last month") ||
    q.includes("employees joined last month")
  ) {
    return { tool: "database", params: { type: "count_joined_last_month" } };
  }

  if (q.includes("employees") && q.includes("how many")) {
    return { tool: "database", params: { type: "count_employees" } };
  }

  // Default
  return {
    tool: "none",
    params: { text: `I don't know how to route: ${query}` },
  };
}

module.exports = { askLLMForRouting };
