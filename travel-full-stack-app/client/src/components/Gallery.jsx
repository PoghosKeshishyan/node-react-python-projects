export function Gallery({ galleryHeading, gallery }) {
    return (
        <div className='Gallery' id='gallery'>
            <h2 className='heading'>
                {galleryHeading.heading}
            </h2>

            <div className='gallery-container'>
                {
                    gallery.map(item => (
                        <div key={item.id} className='item'>
                            <span className='discount'>{item.discount}</span>
                            <img src={`${process.env.REACT_APP_BACKEND_URL}/${item.img_url}`} alt={item.title} />

                            <div className='content'>
                                <p>{item.title}</p>
                                <p>${item.price}</p>
                            </div>
                        </div>
                    ))
                }
            </div>
        </div>
    );
}