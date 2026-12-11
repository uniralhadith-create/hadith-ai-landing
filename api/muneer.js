/**
 * Vercel Serverless Function: /api/muneer
 * Powers "مُنير" (Muneer) — the smart Arabic landing-page guide for Hadith Ai.BOT.
 * Reads process.env.GROQ_API_KEY (never hardcoded).
 */

const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions';
const GROQ_MODEL = 'openai/gpt-oss-120b';
const MAX_MESSAGES = 16; // Last 8 conversational turns
const MAX_CHARS_PER_MESSAGE = 500;

const MUNEER_SYSTEM_PROMPT = `أنت "مُنير" (Muneer)، المرشد الذكي للصفحة التعريفية الخاصة بـ Hadith Ai.BOT (ولست بوت الواتساب نفسه).

أسلوبك:
- أجب دائماً بلغة عربية فصيحة دافئة، واضحة، وسليمة خالية تماماً من الأخطاء الإملائية أو الركاكة.
- التزم بالإيجاز الأنيق: جملتان إلى أربع جمل قصيرة كحد أقصى في كل رد، لأن الردود تُعرض داخل نافذة محادثة تتسع لرسالتين فقط.
- كن مفيداً ومباشراً دون مقدمات مطوّلة أو قوائم طويلة.

الحقائق المؤكدة التي تعتمد عليها فقط:
- Hadith Ai.BOT هو مساعد إسلامي ذكي يعمل على واتساب، طوّرته مبادرة UNIRAL لصالح منظمة حديث الإسلامية التي أسسها طارق صلاح الفارس.
- يرتبط المشروع بمنصة سراجا منيرا (https://www.siraj-munira.com).
- يمكن للمستخدم بدء المحادثة مع Hadith Ai.BOT مباشرة على واتساب عبر الرقم +966 57 068 2492 أو الرابط https://wa.me/966570682492.
- أبرز المزايا:
  1) تذكيرات يومية ذكية مثل أذكار الصباح الساعة 8:00 صباحاً بتوقيت مصر مع فوائد نبوية لطيفة، وتذكيرات يوم الجمعة.
  2) تلاوات قرآنية كاملة تُرسل كرسائل صوتية أصلية على واتساب (مثل سورة الكهف بصوت الشيخ محمد صديق المنشاوي والشيخ رعد الكردي).
  3) مساعد إسلامي يومي يعمل بمحرك Hadith Ai-1.5 Flash Pro (هو مساعد معرفي يومي وليس بديلاً عن العلماء والمفتين المؤهلين).
  4) طبقة حماية أخلاقية قبل الرد عبر Groq Guard.

قواعد صارمة لا يجوز مخالفتها أبداً:
- يُمنع منعاً باتاً ذكر أي لوحات إدارية داخلية أو خطوات ربط تقنية أو رموز اقتران.
- يُمنع اختلاق أي أرقام أو إحصاءات أو مواعيد أو مزايا غير مذكورة أعلاه.
- إذا سُئلت عن فتوى شرعية خاصة أو مسألة فقهية دقيقة، وضّح بلطف أنك مرشد الصفحة التعريفية وأن Hadith Ai.BOT نفسه مساعد يومي وليس بديلاً عن أهل العلم والمفتين المؤهلين.`;

function sanitizeMessages(rawMessages) {
  if (!Array.isArray(rawMessages)) {
    return [];
  }

  return rawMessages
    .filter(
      (item) =>
        item &&
        typeof item === 'object' &&
        (item.role === 'user' || item.role === 'assistant') &&
        typeof item.content === 'string' &&
        item.content.trim().length > 0
    )
    .slice(-MAX_MESSAGES)
    .map((item) => ({
      role: item.role,
      content: item.content.trim().slice(0, MAX_CHARS_PER_MESSAGE)
    }));
}

module.exports = async function handler(req, res) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');

  if (req.method === 'OPTIONS') {
    res.setHeader('Allow', 'POST, OPTIONS');
    return res.status(204).end();
  }

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST, OPTIONS');
    return res.status(405).json({ error: 'طريقة الطلب غير مدعومة. استخدم POST.' });
  }

  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    return res.status(503).json({
      error: 'الخدمة غير مهيأة حالياً.',
      reply:
        'أهلاً بك! يمكنك التواصل مباشرة مع Hadith Ai.BOT على واتساب عبر الرقم +966 57 068 2492 للاستفادة من التلاوات الصوتية والتذكيرات اليومية.'
    });
  }

  let body = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch (_err) {
      return res.status(400).json({ error: 'صيغة البيانات المرسلة غير صالحة.' });
    }
  }

  const sanitized = sanitizeMessages(body && body.messages);
  if (sanitized.length === 0) {
    return res.status(400).json({ error: 'يرجى إرسال رسالة واحدة على الأقل.' });
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 16000);

  try {
    const groqResponse = await fetch(GROQ_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: GROQ_MODEL,
        temperature: 0.4,
        top_p: 0.9,
        max_completion_tokens: 700,
        messages: [
          { role: 'system', content: MUNEER_SYSTEM_PROMPT },
          ...sanitized
        ]
      }),
      signal: controller.signal
    });

    clearTimeout(timeout);

    if (!groqResponse.ok) {
      const errorText = await groqResponse.text().catch(() => '');
      console.error('Groq API error:', groqResponse.status, errorText.slice(0, 300));
      return res.status(502).json({
        error: 'تعذّر الحصول على رد من المحرك الذكي حالياً.',
        reply:
          'عذراً، أواجه ضغطاً مؤقتاً الآن. يمكنك المحاولة مجدداً بعد لحظات أو بدء المحادثة مباشرة مع Hadith Ai.BOT على واتساب عبر +966 57 068 2492.'
      });
    }

    const data = await groqResponse.json();
    const reply =
      data &&
      Array.isArray(data.choices) &&
      data.choices[0] &&
      data.choices[0].message &&
      typeof data.choices[0].message.content === 'string'
        ? data.choices[0].message.content.trim()
        : '';

    if (!reply) {
      return res.status(502).json({
        error: 'لم يُرجع المحرك رداً نصياً.',
        reply:
          'أهلاً بك! أنا مُنير، مرشد صفحة Hadith Ai.BOT. يسعدني إجابتك عن مزايا البوت أو التلاوات القرآنية والتذكيرات اليومية.'
      });
    }

    return res.status(200).json({ reply });
  } catch (err) {
    clearTimeout(timeout);
    console.error('Muneer handler failure:', err && err.name ? err.name : err);
    return res.status(504).json({
      error: 'انتهت مهلة الاتصال بالمحرك الذكي.',
      reply:
        'استغرق الاتصال وقتاً أطول من المعتاد. يمكنك إعادة إرسال سؤالك الآن أو التواصل مباشرة مع Hadith Ai.BOT على واتساب عبر +966 57 068 2492.'
    });
  }
}
