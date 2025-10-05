import axios from 'axios';

// Simple heuristic/random predictor as default. Optionally tries Hugging Face if token provided.
export async function predictGoldPrice({ date, usdIndex, oilPrice, interestRate }) {
  const hfToken = process.env.HF_TOKEN?.trim();
  const useHF = Boolean(hfToken);

  if (useHF) {
    try {
      // NOTE: Replace with a real regression model endpoint if desired.
      // Example public placeholder; most regression models require proper input formatting.
      const model = process.env.HF_MODEL || 'tiiuae/falcon-7b-instruct';
      const response = await axios.post(
        `https://api-inference.huggingface.co/models/${model}`,
        {
          inputs: `Predict gold price given usdIndex=${usdIndex}, oilPrice=${oilPrice}, interestRate=${interestRate}. Respond only with a number.`,
          parameters: { max_new_tokens: 10, temperature: 0.1 },
        },
        { headers: { Authorization: `Bearer ${hfToken}` }, timeout: 8000 }
      );
      const text = Array.isArray(response.data)
        ? response.data[0]?.generated_text || ''
        : response.data?.generated_text || JSON.stringify(response.data);
      const extracted = Number(String(text).match(/[0-9]+\.?[0-9]*/)?.[0]);
      if (!Number.isNaN(extracted)) {
        return extracted;
      }
      // fallthrough to heuristic if parsing failed
    } catch (err) {
      console.warn('HF prediction failed, falling back to heuristic:', err?.message || err);
    }
  }

  // Heuristic: base + weighted contributions + noise
  const base = 1850;
  const usdEffect = (100 - Number(usdIndex || 0)) * 0.8; // stronger USD often lowers gold
  const oilEffect = Number(oilPrice || 0) * 0.5; // higher oil can push inflation/gold
  const rateEffect = (2 - Number(interestRate || 0)) * 50; // lower rates can lift gold
  const timeEffect = new Date(date || Date.now()).getDay() * 1.5; // tiny day-of-week effect
  const noise = (Math.random() - 0.5) * 20;
  const predicted = base + usdEffect + oilEffect + rateEffect + timeEffect + noise;
  return Math.max(0, Math.round(predicted * 100) / 100);
}
