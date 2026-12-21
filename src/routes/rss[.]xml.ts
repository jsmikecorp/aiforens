import { createFileRoute } from "@tanstack/react-router";
import { GUIDES, SITE, publicOrigin } from "@/lib/site";

type FeedEntry = { path: string; title: string; description: string; date: string };

const STATIC_ENTRIES: FeedEntry[] = [
  {
    path: "/",
    title: SITE.title,
    description: SITE.description,
    date: "2026-12-21",
  },
  {
    path: "/guides",
    title: "AI 판독 가이드 · AI 글·댓글·카톡 진위 판별법 - AIForens",
    description:
      "AI가 쓴 글과 카카오톡·커뮤니티 댓글을 판독할 때 확인해야 할 핵심 언어 신호, 전처리 방법, 오탐을 피하는 실전 기준을 정리한 AIForens 가이드 모음입니다.",
    date: "2026-12-21",
  },
];

const INFO_ENTRIES: FeedEntry[] = [
  {
    path: "/about",
    title: "서비스 소개 · AI 판독 원리와 한계 - AIForens",
    description: "AIForens AI 판독기의 브라우저 내 로컬 분석 원리와 1차 판독 결과의 한계를 안내합니다.",
    date: "2026-12-21",
  },
  {
    path: "/privacy",
    title: "개인정보처리방침 - AIForens AI 판독기",
    description: "AIForens(aiforens.com)의 입력 텍스트·파일 서버 미전송 원칙과 Google AdSense 쿠키 고지입니다.",
    date: "2026-12-21",
  },
  {
    path: "/terms",
    title: "이용약관 - AIForens AI 판독기",
    description: "AIForens(aiforens.com) 무료 AI 판독 서비스의 이용 조건과 1차 확률 판독 결과의 면책 범위입니다.",
    date: "2026-12-21",
  },
  {
    path: "/contact",
    title: "문의 안내 - AIForens AI 판독기",
    description: "AIForens(aiforens.com) 오탐·미탐 제보, 기능 개선 요청, 오류 신고 및 제휴 문의 안내입니다.",
    date: "2026-12-21",
  },
];

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function toRfc822(isoDate: string): string {
  return new Date(isoDate + "T09:00:00+09:00").toUTCString();
}

export const Route = createFileRoute("/rss.xml")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const origin = publicOrigin(request);
        const guideEntries: FeedEntry[] = GUIDES.map((guide) => ({
          path: guide.to,
          title: guide.title + " - AIForens",
          description: guide.description,
          date: guide.publishedAt,
        }));
        const entries = [...STATIC_ENTRIES, ...guideEntries, ...INFO_ENTRIES];
        const items = entries
          .map((entry) => {
            const url = origin + entry.path;
            return [
              "    <item>",
              "      <title>" + escapeXml(entry.title) + "</title>",
              "      <link>" + escapeXml(url) + "</link>",
              '      <guid isPermaLink="true">' + escapeXml(url) + "</guid>",
              "      <description>" + escapeXml(entry.description) + "</description>",
              "      <pubDate>" + toRfc822(entry.date) + "</pubDate>",
              "    </item>",
            ].join("\n");
          })
          .join("\n");
        const body = [
          '<?xml version="1.0" encoding="UTF-8"?>',
          '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
          "  <channel>",
          "    <title>AI 판독기 - AIForens</title>",
          "    <link>" + escapeXml(origin + "/") + "</link>",
          "    <description>AI가 쓴 글·댓글·카카오톡·PDF·이미지 판독기와 AI 판독 실전 가이드 피드</description>",
          "    <language>ko</language>",
          "    <lastBuildDate>" + new Date().toUTCString() + "</lastBuildDate>",
          '    <atom:link href="' + escapeXml(origin + "/rss.xml") + '" rel="self" type="application/rss+xml" />',
          items,
          "  </channel>",
          "</rss>",
          "",
        ].join("\n");
        return new Response(body, {
          headers: { "content-type": "application/rss+xml; charset=utf-8" },
        });
      },
    },
  },
});
