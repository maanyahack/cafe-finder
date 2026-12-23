function CafeCard({name, location, rating, description, hours, price, contact}) {
    return (
        <article className="cafe-card">
            <h3 className="cafe-name">{name}</h3>
            <p className="cafe-location">{location}</p>
            <p className="cafe-rating">Rating: {rating}/5</p>
            <p className="cafe-description">
                {description}
            </p>
            <p className="cafe-hours">Open: {hours}</p>
            <p className="cafe-price">Price Range: {price}</p>
            <p className="cafe-contact">Contact: {contact}</p>
        </article>
    );
}

export default CafeCard;