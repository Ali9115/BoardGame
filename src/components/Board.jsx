import knightImg from "../assets/knight.png";
import itemImg from "../assets/item.png";
import dragonImg from "../assets/dragon.png";
import "./Board.css";

const Board = ({ knightIndex, items, enemies }) => {
  return (
    <div className="grid">
      {Array.from({ length: 100 }).map((_, i) => (
        <div key={i} className="cell">
          {knightIndex === i && <img src={knightImg} alt="Knight" />}
          {items.includes(i) && <img src={itemImg} alt="Item" />}
          {enemies.includes(i) && <img src={dragonImg} alt="Dragon" />}
        </div>
      ))}
    </div>
  );
};

export default Board;
