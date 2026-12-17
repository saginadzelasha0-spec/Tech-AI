export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'მხოლოდ POST მოთხოვნაა დაშვებული' });
  }

  const { message } = req.body;
  const apiKey = process.env.GEMINI_API_KEY;

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        system_instruction: {
          parts: [{ text: 'შენ ხარ Tech AI — პრაქტიკული და სისტემური ტექნიკური დიაგნოსტიკის ასისტენტი.' }]
        },
        contents: [{ parts: [{ text: message }] }]
      })
    }
  );

  const data = await response.json();
  res.status(200).json(data);
}
