"use client";

import { useEffect, useState } from "react";

const profile = {
  name: "김개발",
  bio: "풀스택 개발자 | 요즘에는 AI 개발에 관심이 많아요",
  image: "/profile.jpg",
};

const links = [
  { id: "github", title: "⚧️ 깃허브", url: "https://github.com/jckim95-a11y" },
  { id: "blog", title: "🐂 블로그", url: "https://blog.example.com" },
  { id: "email", title: "📧 이메일", url: "mailto:jckim95@gmail.com" },
];

export default function Home() {
  const [clicks, setClicks] = useState<Record<string, number>>({});

  useEffect(() => {
    fetch("/api/clicks")
      .then((r) => r.json())
      .then(setClicks)
      .catch(() => {});
  }, []);

  async function handleClick(id: string) {
    setClicks((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));
    await fetch("/api/clicks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ linkId: id }),
    });
  }

  return (
    <main className="flex min-h-screen items-start justify-center px-6 pt-20 pb-32">
      <div className="w-full max-w-sm">
        {/* 프로필 */}
        <div className="flex flex-col items-center">
          <img
            src={profile.image}
            alt={profile.name}
            className="h-28 w-28 rounded-full object-cover object-[center_20%] ring-4 ring-white/70 shadow-lg"
          />
          <h1 className="mt-5 text-2xl font-bold text-gray-800">
            {profile.name}
          </h1>
          <p className="mt-1.5 text-sm text-gray-500">{profile.bio}</p>
        </div>

        {/* 링크 카드 목록 */}
        <ul className="mt-10 flex flex-col gap-4">
          {links.map((link) => (
            <li key={link.id}>
              <a
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => handleClick(link.id)}
                className="flex items-center justify-between rounded-2xl border border-white/40 bg-white/50 px-5 py-4 font-medium text-gray-700 shadow-sm backdrop-blur-md transition-all duration-200 hover:bg-white/70 hover:shadow-md"
              >
                <span className="flex-1 text-center">{link.title}</span>
                <span className="ml-2 text-xs text-gray-400">
                  {clicks[link.id] ?? 0}회
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
