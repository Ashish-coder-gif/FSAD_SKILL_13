function App() {
  return (
    <div>
      <h1>Full Stack App</h1>
      <button onClick={callAPI}>Call Backend</button>
    </div>
  );
}

function callAPI() {
  fetch("http://localhost:8080/api")
    .then(res => res.text())
    .then(data => alert(data));
}

export default App;