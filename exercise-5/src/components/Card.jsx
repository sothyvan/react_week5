export default function Card({info}){
    return(
        <div className="cardbox">
            <div className="image">
                <img src={info.image.src} alt={info.image.alt} />
            </div>
            <div className="description">
                <h4>{info.name}</h4>
                <p>{info.class}</p>
                <p>{info.specialize}</p>
            </div>
        </div>
    );
}