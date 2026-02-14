import { useRef, useState } from "react";
import "./App.css";

// Wrapper Component (Composition)
function Wrapper({ children }) {
  return <div className="wrapper">{children}</div>;
}

// Reusable Card Component (Composition)
function Card({ title, children }) {
  return (
    <div className="card">
      <h2>{title}</h2>
      {children}
    </div>
  );
}

function App() {
  // Controlled input
  const [name, setName] = useState("");

  // Uncontrolled input
  const emailRef = useRef();

  const handleUncontrolled = () => {
    alert("Uncontrolled Input Value: " + emailRef.current.value);
  };

  return (
    <div className="app">
      <header className="header">
        <h1>Styling Strategies in React</h1>
        <p>Controlled vs Uncontrolled UI & Component Composition</p>
      </header>

      <Wrapper>
        <Card title="Controlled Input (useState)">
          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <p>Live Value: {name}</p>
        </Card>

        <Card title="Uncontrolled Input (useRef)">
          <input type="text" placeholder="Enter your email" ref={emailRef} />
          <button onClick={handleUncontrolled}>
            Get Value
          </button>
        </Card>

        <Card title="Why Tailwind / Modern CSS?">
          <ul>
            <li>Faster UI development</li>
            <li>Consistency in design</li>
            <li>Scalable and maintainable</li>
            <li>Component-based styling</li>
          </ul>
        </Card>
      </Wrapper>
    </div>
  );
}

export default App;
