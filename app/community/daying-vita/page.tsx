export default function DayingVitaPage() {
  return (
    <main className="p-4 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">大映Vita 社區</h1>
      <section className="mb-6">
        <p>📍 台中市北屯區｜總戶數：142｜車位：平面98＋機械48｜房型：2–3房</p>
      </section>
      <section className="mb-6">
        <h2 className="text-xl font-semibold mb-2">樓層平面圖</h2>
        <img src="/images/daying-vita-floorplan.jpg" alt="樓層圖" className="rounded shadow" />
      </section>
      <section>
        <h2 className="text-xl font-semibold mb-2">團購服務</h2>
        <ul className="space-y-3">
          {["驗屋", "空調冷氣", "系統櫃", "窗簾", "細清", "傢俱傢飾", "家電"].map((item) => (
            <li key={item} className="border p-3 rounded shadow flex justify-between">
              <span>{item}</span>
              <button className="bg-blue-600 text-white px-3 py-1 rounded">我要參加</button>
            </li>
          ))}
        </ul>
      </section>
    </main>
  )
}