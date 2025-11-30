import '../styles/Offers.css'

export function Offers({ offersData }) {
    return (
        <div className="Offers container">
            <h2 className="heading">{offersData.offers_heading.heading}</h2>

            <div className="chairs">
                {
                    offersData.offers_items.map(item => (
                        <div className="chair" key={item.id}>
                            <img src={item.image} alt="chair" />
                            <p className="descr">{item.descr}</p>
                            <p className="price">{item.price}</p>
                            <a href={item.btn_url} className="btn green">{item.btn_text}</a>
                        </div>
                    ))
                }
            </div>
        </div>
    );
}