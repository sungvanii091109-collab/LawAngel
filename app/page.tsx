# LawAngel
AI legal assistant
export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-10">
      <h1 className="text-5xl font-bold mb-6">
        LawAngel ⚖️
      </h1>

      <p className="text-gray-600 mb-8">
        AI 법률 도우미
      </p>

      <div className="w-full max-w-xl">
        <textarea
          className="w-full border rounded-xl p-4 h-40"
          placeholder="궁금한 법률 문제를 입력하세요"
        />

        <button
          className="mt-4 w-full bg-black text-white rounded-xl p-3"
        >
          분석하기
        </button>
      </div>
    </main>
  );
}
