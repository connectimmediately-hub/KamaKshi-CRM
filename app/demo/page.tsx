export default function Demo() {
  return (
    <div style={{ fontFamily: 'Arial', background: '#FFF7ED', minHeight: '100vh', textAlign: 'center', paddingBottom: 20 }}>
      <div style={{ background: '#000', color: '#fff', padding: 8, fontWeight: 'bold' }}>🔥 DEMO VERSION - AshmaKshi 🔥</div>
      <div style={{ background: '#7C3AED', color: '#fff', padding: 35, borderRadius: '0 0 30px 30px' }}>
        <h1>✨ AshmaKshi ✨</h1>
        <h1>Learn, Play, Grow With AI</h1>
        <p>Tuitions, Games aur AI Tools - sab kuch ek hi jagah.</p>
      </div>

      {/* WEBSITE */}
      <div style={{ background: '#fff', margin: 15, padding: 20, borderRadius: 20, textAlign: 'left' }}>
        <h3>🌐 Website</h3>
        <p>Apni khud ki Website banao - Business, School, Shop ke liye</p>
        <p style={{ color: '#7C3AED', fontSize: 22, fontWeight: 'bold' }}>₹999 / website</p>
        <p>✅ 1 Page Website ✅ WhatsApp Button ✅ Mobile Friendly</p>
      </div>

      {/* STUDIO */}
      <div style={{ background: '#fff', margin: 15, padding: 20, borderRadius: 20, textAlign: 'left' }}>
        <h3>🎨 Studio</h3>
        <p>Photo, Video aur Poster Studio</p>
        <p style={{ color: '#7C3AED', fontSize: 22, fontWeight: 'bold' }}>₹499 / design</p>
        <p>✅ Poster Design ✅ Reels / Video ✅ Logo Design</p>
      </div>

      {/* GAMES */}
      <div style={{ background: '#fff', margin: 15, padding: 20, borderRadius: 20, textAlign: 'left' }}>
        <h3>🎮 Games</h3>
        <p>Learning + Fun Games</p>
        <p style={{ color: '#7C3AED', fontSize: 22, fontWeight: 'bold' }}>₹256 / month</p>
        <p>✅ Mind Games ✅ Maths Games ✅ Memory Games</p>
      </div>

      {/* TUITIONS + AI */}
      <div style={{ background: '#fff', margin: 15, padding: 20, borderRadius: 20, textAlign: 'left' }}>
        <h3>📚 Tuitions - ₹500 / month</h3>
        <p>Class 1st to 10th - Sab Subjects</p>
        <h3>🤖 AI Tools - ₹3999 / course</h3>
        <p>ChatGPT, Photo/Video, Future Skills</p>
      </div>

      <div style={{ background: '#fff', margin: 15, padding: 20, borderRadius: 20, border: '2px solid #F59E0B' }}>
        <h3>🔥 Combo - Best Deal</h3>
        <p>Tuitions + Games + AI</p>
        <p><s>₹4755</s> <span style={{ color: '#7C3AED', fontSize: 22, fontWeight: 'bold' }}>₹3999 Only</span></p>
      </div>

      <div style={{ background: '#fff', margin: 15, padding: 20, borderRadius: 20 }}>
        <h2>Join AshmaKshi Now! (DEMO)</h2>
        <p>📞 +91 9492667641<br/>📧 connectimmediately@gmail.com<br/>📍 Hyderabad, Telangana | © 2026 AshmaKshi</p>
        <a href="https://wa.me/919492667641?text=Hi AshmaKshi! Join Karna Hai" style={{ background: '#22C55E', color: '#fff', padding: 14, borderRadius: 12, display: 'block', fontWeight: 'bold', textDecoration: 'none' }}>WhatsApp pe Join Karo</a>
      </div>
    </div>
  );
}
