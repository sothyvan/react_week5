import Card from "./components/Card";
import { PROFILES } from "./data";


function App() {
  return (
    <div className="card-container">
      {PROFILES.map((data) => (
        <Card 
          info={data} 
        />
      ))}
    </div>
  );
}

export default App;
