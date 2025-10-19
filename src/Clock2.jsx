function Clock() {
  return (
    <svg viewBox="0 0 100 100" className="clock">
      <line
        x1="50"
        y1="4"
        x2="50"
        y2="50"
        stroke="#FF2D00"
        strokeWidth={10}
        style={{
          transformOrigin: "50% 50% 0",
        }}
      />
      <line
        x1="50"
        y1="14"
        x2="50"
        y2="50"
        stroke="#0050FF"
        strokeWidth={10}
        style={{
          transformOrigin: "50% 50% 0",
        }}
      />
      <circle cx="50" cy="50" r="5" fill="#FAAB00" />
    </svg>
  );
}

function App2() {
  return (
    <div className="container">
      <div className="row">
        <Clock />
        <Clock />
        <Clock />
        <Clock />
        <Clock />
        <Clock />
        <Clock />
        <Clock />
      </div>
      <div className="row">
        <Clock />
        <Clock />
        <Clock />
        <Clock />
        <Clock />
        <Clock />
        <Clock />
        <Clock />
      </div>
      <div className="row">
        <Clock />
        <Clock />
        <Clock />
        <Clock />
        <Clock />
        <Clock />
        <Clock />
        <Clock />
      </div>
    </div>
  );
}

export default App2;