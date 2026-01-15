import "./Buttons.css";

const Buttons = ({ startGame, resetGame, spawnEntities, status }) => {
  const isDisabled =
    status === "playing" || status === "lost" || status === "won";

  return (
    <div className="button-group">
      <button onClick={startGame} disabled={isDisabled}>
        Start Game
      </button>
      <button onClick={resetGame}>Reset</button>
      <button onClick={spawnEntities} disabled={isDisabled}>
        Pattern
      </button>
    </div>
  );
};

export default Buttons;
