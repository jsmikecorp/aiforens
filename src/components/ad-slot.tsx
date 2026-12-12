import { useEffect } from "react";
import { SITE, type AdPlace } from "@/lib/site";

export function AdSlot({ place }: { place: AdPlace }) {
  const client = SITE.adsenseClient.trim();
  const slot = SITE.adsenseSlots[place].trim();
  const unit = SITE.naverUnits[place].trim();
  const naverSrc = SITE.naverScriptSrc.trim();
  const adsenseOn = Boolean(client && slot);
  const naverOn = Boolean(naverSrc.startsWith("https://") && unit);

  useEffect(() => {
    if (!adsenseOn) return;
    const page = window as Window & { adsbygoogle?: unknown[] };
    page.adsbygoogle = page.adsbygoogle || [];
    try {
      page.adsbygoogle.push({});
    } catch {
      /* 승인 전 단위는 비워 둡니다. */
    }
  }, [adsenseOn, slot]);

  if (!adsenseOn && !naverOn) return null;

  return (
    <aside data-ad-place={place} data-ad-ready="true" aria-label="광고" className="min-h-16 overflow-hidden">
      {adsenseOn ? (
        <ins
          className="adsbygoogle"
          style={{ display: "block" }}
          data-ad-client={client}
          data-ad-slot={slot}
          data-ad-format="auto"
          data-full-width-responsive="true"
        />
      ) : null}
      {naverOn ? <div id={unit} data-naver-ad-unit={unit} /> : null}
    </aside>
  );
}

export function NaverAdScript() {
  const src = SITE.naverScriptSrc.trim();
  if (!src.startsWith("https://")) return null;
  return <script async src={src} />;
}
