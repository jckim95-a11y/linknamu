const profile = {
  name: "김클로",
  bio: "최강의 바이브코더",
  image: "https://api.dicebear.com/9.x/thumbs/svg?seed=linknamu",
};

const links = [
  { title: "GitHub", url: "https://github.com" },
  { title: "LinkedIn", url: "https://linkedin.com" },
  { title: "Blog", url: "https://blog.example.com" },
];

export default function Home() {
  return (
    <main className="flex min-h-screen items-start justify-center bg-gray-50 px-4 pt-16 pb-32">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-sm">
        {/* 프로필 */}
        <div className="flex flex-col items-center">
          <img
            src={profile.image}
            alt={profile.name}
            className="h-24 w-24 rounded-full border-2 border-gray-200 object-cover"
          />
          <h1 className="mt-4 text-xl font-bold text-gray-900">
            {profile.name}
          </h1>
          <p className="mt-1 text-sm text-gray-500">{profile.bio}</p>
        </div>

        {/* 링크 카드 목록 */}
        <ul className="mt-8 flex flex-col gap-3">
          {links.map((link) => (
            <li key={link.title}>
              <a
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-xl border border-gray-200 px-4 py-3 text-center font-medium text-gray-800 transition-colors hover:bg-gray-100"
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
