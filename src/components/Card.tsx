import { useState } from 'react'

type CardProps = {
    title: string;
    description: string;
}

const Card = ({ title, description}: CardProps) => {
    const [likes, setLikes] = useState(0)

    const handleIncrease = () => {
        setLikes(likes + 1)
    }

    const handleDecrease = () => {
        setLikes(likes - 1)
    }

    const handleReset = () => {
        setLikes(0)
    }

    return (
        <div className="card">
            <h3>{title}</h3>
            <p>{description}</p>

            <button onClick={handleIncrease}>
                Incrementar
            </button>

            <button onClick={handleDecrease}>
                Decrementar
            </button>

            <button onClick={handleReset}>
                Reset
            </button>
        </div>
    );
};

export default Card;