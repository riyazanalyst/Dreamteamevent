export async function sendTelegramMessage(config, htmlContent) {
  if (!config?.telegram?.enabled) return;
  const { botToken, chatId } = config.telegram;
  if (!botToken || !chatId) {
    console.warn("Telegram notifications enabled but botToken or chatId is missing.");
    return;
  }

  const url = `https://api.telegram.org/bot${botToken}/sendMessage`;
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text: htmlContent,
        parse_mode: "HTML"
      })
    });
    if (!response.ok) {
      console.error("Failed to send Telegram message", await response.text());
    }
  } catch (error) {
    console.error("Error sending Telegram notification:", error);
  }
}
