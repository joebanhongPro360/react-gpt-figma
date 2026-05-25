
import './App.css'

function App() {
  return (
    <main className="modal-page">
      <div className="modal-overlay" data-node-id="37:1125" data-name="shadow" />

      <section
        className="service-modal"
        aria-labelledby="service-modal-title"
        data-node-id="106:566"
        data-name="mobile S two but"
      >
        <button className="modal-close" type="button" aria-label="關閉">
          <span aria-hidden="true" />
        </button>

        <div className="modal-copy">
          <h1 id="service-modal-title">找不到您需要的服務？</h1>
          <p>請告訴我們您需要的服務，以便我們新增您需要的服務</p>
        </div>

        <div className="modal-actions" aria-label="提交選項">
          <button className="cta cta-fill" type="button">
            送出
          </button>
          <button className="cta cta-outline" type="button">
            送出
          </button>
        </div>
      </section>
    </main>
  )
}

export default App
