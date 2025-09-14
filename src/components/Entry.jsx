import marker from "../images/marker.png";

function Entry(props) {
  return (
    <main>
      <article className="journal-entry">
        <div className="main-img-container">
          <img className="main-img" src={props.img.src} alt={props.img.alt} />
        </div>
        <div className="info-container">
          <img className="marker" src={marker} alt="marker" />
          <span className="country">{props.country}</span>
          <a href={props.googleMapLink}>View on Google Maps</a>
          <h2 className="entry-title">{props.title}</h2>
          <p className="trip-dates">{props.dates}</p>
          <p className="entry-text">{props.text}</p>
        </div>
      </article>
    </main>
  );
}

export default Entry;
