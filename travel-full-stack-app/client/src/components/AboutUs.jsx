export function AboutUs({ aboutUs }) {
    return (
        <div className='AboutUs' id='about'>
            <h2 className='heading'>
                {aboutUs.heading}
            </h2>

            <div className='about-container'>
                <div className='video-container'>
                    <video src={`${process.env.REACT_APP_BACKEND_URL}/${aboutUs.vid_url}`} autoPlay muted loop />
                    <h3>{aboutUs.vid_text}</h3>
                </div>

                <div className='content'>
                    <h3>{aboutUs.sub_heading}</h3>
                    <p>{aboutUs.descr}</p>
                    <a href={aboutUs.btn_url} className='btn'>{aboutUs.btn_text}</a>
                </div>
            </div>
        </div>
    );
}