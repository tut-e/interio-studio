interface LeadPayload {
  name: string;
  phone: string;
  objectType?: string;
  area?: number;
  estimatedPrice?: string;
  lang: string;
}

export async function sendTelegramLead(data: LeadPayload): Promise<boolean> {
  const BOT_TOKEN = import.meta.env.VITE_TG_BOT_TOKEN;
  const CHAT_ID = import.meta.env.VITE_TG_CHAT_ID;

  const text = [
    `🏛 <b>Новая заявка с сайта Interio (${data.lang.toUpperCase()})</b>`,
    `👤 <b>Имя:</b> ${data.name}`,
    `📞 <b>Телефон:</b> ${data.phone}`,
    data.objectType ? `🏠 <b>Объект:</b> ${data.objectType}` : "",
    data.area ? `📐 <b>Площадь:</b> ${data.area} м²` : "",
    data.estimatedPrice ? `💰 <b>Расчёт сметы:</b> ${data.estimatedPrice}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  const response = await fetch(
    `https://api.telegram.org/${BOT_TOKEN}/sendMessage`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: CHAT_ID,
        text,
        parse_mode: "HTML",
      }),
    },
  );

  return response.ok;
}
