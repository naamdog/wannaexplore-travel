import Script from "next/script";

type Props = {
  id: string;
  data: object;
};

// Uses next/script's children-as-string pattern for JSON-LD.
// JSON.stringify with the < replacement prevents </script> breakouts.
export function JsonLd({ id, data }: Props) {
  const payload = JSON.stringify(data).replace(/</g, "\\u003c");
  return (
    <Script
      id={id}
      type="application/ld+json"
      strategy="beforeInteractive"
    >
      {payload}
    </Script>
  );
}
