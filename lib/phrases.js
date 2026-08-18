// Pool of phrases in different languages. The API picks one at random on every request.
export const PHRASES = [
  { lang: "Українська", code: "uk", text: "Життя — це те, що з тобою відбувається, поки ти будуєш інші плани." },
  { lang: "English", code: "en", text: "The only way to do great work is to love what you do." },
  { lang: "Español", code: "es", text: "La vida es lo que pasa mientras estás ocupado haciendo otros planes." },
  { lang: "Français", code: "fr", text: "La vie est un mystère qu'il faut vivre, et non un problème à résoudre." },
  { lang: "Deutsch", code: "de", text: "Nicht weil es schwer ist, wagen wir es nicht, sondern weil wir es nicht wagen, ist es schwer." },
  { lang: "Italiano", code: "it", text: "La vita è ciò che ti accade mentre sei impegnato a fare altri progetti." },
  { lang: "日本語", code: "ja", text: "人生とは、自分が他の計画を立てている間に起こっていることである。" },
  { lang: "中文", code: "zh", text: "生活就是当你忙于制定其他计划时发生的事情。" },
  { lang: "Português", code: "pt", text: "A vida é o que acontece enquanto você está ocupado fazendo outros planos." },
  { lang: "العربية", code: "ar", text: "الحياة هي ما يحدث لك بينما تكون مشغولاً بعمل خطط أخرى." },
];

export function getRandomPhrase() {
  const item = PHRASES[Math.floor(Math.random() * PHRASES.length)];
  return { ...item, id: `${item.code}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}` };
}
