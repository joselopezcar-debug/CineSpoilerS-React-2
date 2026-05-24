const Card = () => {
    const title = "José Alonso"  
    const description = "Student"

    return (
        <div className="card">
            <h3>{title}</h3>
            <p>{description}</p>
        </div>
    );
};

export default Card;