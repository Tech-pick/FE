import './App.css'

function App() {
  return (
    <div className="container">
      <header className="header">
        <h1 className="logo">Tech-Pick</h1>
      </header>

      <main className="hero">
        <h2 className="title">지식의 파편을<br/>하나의 인사이트로.</h2>
        <p className="description">
          흩어져 있는 기술 아티클과 정보를 한곳에 모으고 관리하세요. <br/>
          당신의 성장을 돕는 스마트한 기술 큐레이션 서비스입니다.
        </p>
        <div className="btn-group">
          <button className="btn-primary">시작하기</button>
          <button className="btn-secondary">더 알아보기</button>
        </div>
      </main>
    </div>
  )
}

export default App