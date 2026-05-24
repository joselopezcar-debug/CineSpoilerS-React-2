type CardProps = {
    title: string;
    description: string;
}

const Card = ({ title, description}: CardProps) => {

    return (
        <div className="card">
            <h3>{title}</h3>
            <p>{description}</p>
        </div>
    );
};

export default Card;