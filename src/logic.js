import { useEffect, useState } from "react";

export const useGameLogic = () => {
    const [knightIndex, setKnightIndex] = useState(0);
    const [items, setItems] = useState([]);
    const [enemies, setEnemies] = useState([]);
    const [status, setStatus] = useState("idle");

    const spawnEntities = () => {
        const newItems = [];
        const newEnemies = [];
        const occupied = [0, 1, 10, 11];

        while (newItems.length < 15) {
            const random = Math.floor(Math.random() * 100);
            if (!occupied.includes(random)) {
                newItems.push(random);
                occupied.push(random);
            }
        }
        while (newEnemies.length < 20) {
            const random = Math.floor(Math.random() * 100);
            if (!occupied.includes(random)) {
                newEnemies.push(random);
                occupied.push(random);
            }
        }
        setItems(newItems);
        setEnemies(newEnemies);
    };

    const startGame = () => {
        if (items.length === 0 && enemies.length === 0) {
            alert("Press Pattern button first to spawn Entities");
            return;
        }
        setKnightIndex(0);
        setStatus("playing");
    };

    const resetGame = () => {
        setKnightIndex(0);
        setStatus("idle");
        setItems([]);
        setEnemies([]);
    };

    useEffect(() => {
        const handleKeys = (e) => {
            if (status !== "playing") return;
            setKnightIndex((prev) => {
                let next = prev;
                if ((e.key === "ArrowUp" || e.key === "w") && prev >= 10) next = prev - 10;
                if ((e.key === "ArrowDown" || e.key === "s") && prev < 90) next = prev + 10;
                if ((e.key === "ArrowLeft" || e.key === "a") && prev % 10 !== 0) next = prev - 1;
                if ((e.key === "ArrowRight" || e.key === "d") && prev % 10 !== 9) next = prev + 1;

                if (enemies.includes(next)) {
                    setStatus("lost");
                    return prev;
                }
                if (items.includes(next)) {
                    const remaining = items.filter((item) => item !== next);
                    setItems(remaining);
                    if (remaining.length === 0) setStatus("won");
                }
                return next;
            });
        };
        window.addEventListener("keydown", handleKeys);
        return () => window.removeEventListener("keydown", handleKeys);
    }, [status, enemies, items]);

    return { knightIndex, items, enemies, status, startGame, resetGame, spawnEntities };
};