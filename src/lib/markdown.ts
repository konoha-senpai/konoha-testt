import { remark } from "remark";
import html from "remark-html";
import { parseMarkdownEmbeds } from "./embeds";

export async function markdownToHtml(markdown: string): Promise<string> {
  const { markdown: cleaned, inlineEmbeds } = parseMarkdownEmbeds(markdown);
  let result = (await remark().use(html).process(cleaned)).toString();

  inlineEmbeds.forEach((embed, i) => {
    result = result.replace(
      `<!-- embed-${i + 1} -->`,
      embed
    );
  });

  return result;
}
