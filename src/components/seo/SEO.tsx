import { Helmet } from "react-helmet-async";
import { site } from "../../config/site";
import { absoluteUrl } from "../../lib/seo";

export function SEO(props: {
  title: string;
  description: string;
  path: string;
}) {
  const fullTitle = `${props.title} — ${site.name}`;
  const url = absoluteUrl(props.path);

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={props.description} />

      <link rel="canonical" href={url} />

      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={props.description} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={absoluteUrl("/og.jpg")} />

      <meta name="twitter:card" content="summary_large_image" />
    </Helmet>
  );
}
