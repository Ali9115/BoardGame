import { useGameLogic } from "./logic";
import Buttons from "./components/Buttons";
import Board from "./components/Board";
import Timer from "./components/Timer";
import Status from "./components/Status";
import "./App.css";

function App() {
  const {
    knightIndex,
    items,
    enemies,
    status,
    startGame,
    resetGame,
    spawnEntities,
  } = useGameLogic();

  return (
    <div className="game-container">
      <Timer status={status} />
      <Status status={status} />
      <Buttons 
        startGame={startGame} 
        resetGame={resetGame} 
        spawnEntities={spawnEntities} 
        status={status} 
      />
      <Board 
        knightIndex={knightIndex} 
        items={items} 
        enemies={enemies} 
      />
    </div>
  );
}

export default App;