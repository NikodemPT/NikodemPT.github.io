// strona główna

function Dashboard({ plants }) {
  return (
    <main className="dashboard">
      <section className="welcome-section">
        <p className="welcome-label">WITAJ W PLANTCARE</p>
        <h1>Zadbaj o swoje rośliny 🌿</h1>
        <p>
          Wszystko, czego potrzebujesz, aby Twoje rośliny
          były zdrowe i piękne.
        </p>
      </section>

      <section className="stats-section">
        <div className="stat-card">
          <span>🪴</span>
          <h2>{plants.length}</h2>
          <p>Moje rośliny</p>
        </div>

        <div className="stat-card">
          <span>💧</span>
          <h2>0</h2>
          <p>Do podlania</p>
        </div>

        <div className="stat-card">
          <span>❤️</span>
          <h2>0</h2>
          <p>Ulubione</p>
        </div>
      </section>

      <section className="reminders-section">
        <h2>Przypomnienia o podlewaniu</h2>
        <p>Nie masz jeszcze żadnych przypomnień.</p>
      </section>
    </main>
  )
}

export default Dashboard
