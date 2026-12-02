const profile = {
  name: "김개발",
  bio: "풀스택 개발자 | 요즘에는 AI 개발에 관심이 많아요",
  image: "/profile.jpg",
};

const links = [
  { title: "⚧️ 깃허브", url: "https://github.com/jckim95-a11y" },
  { title: "🐂 블로그", url: "https://blog.example.com" },
  { title: "📧 이메일", url: "mailto:jckim95@gmail.com" },
];

export default function Home() {
  return (
    <main className="flex min-h-screen items-start justify-center px-6 pt-20 pb-32">
      <div className="w-full max-w-sm">
        {/* 프로필 */}
        <div className="flex flex-col items-center">
          <img
            src={profile.image}
            alt={profile.name}
            className="h-28 w-28 rounded-full object-cover ring-4 ring-white/70 shadow-lg"
          />
          <h1 className="mt-5 text-2xl font-bold text-gray-800">
            {profile.name}
          </h1>
          <p className="mt-1.5 text-sm text-gray-500">{profile.bio}</p>
        </div>

        {/* 링크 카드 목록 */}
        <ul className="mt-10 flex flex-col gap-4">
          {links.map((link) => (
            <li key={link.title}>
              <a
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-2xl border border-white/40 bg-white/50 px-5 py-4 text-center font-medium text-gray-700 shadow-sm backdrop-blur-md transition-all duration-200 hover:bg-white/70 hover:shadow-md"
              >
                {link.title}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
