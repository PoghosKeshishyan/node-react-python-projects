import '../styles/Intro.css';

export function Intro({ introData }) {
    return (
        <div className="Intro" style={{ backgroundImage: `url(${introData.image})` }}>
            <div className="container">
                <div className="content">
                    <h1 className="title">{introData.title}</h1>
                    <p className="descr">{introData.descr}</p>
                    <a href={introData.btn_url} className="btn white">{introData.btn_text}</a>
                </div>
            </div>
        </div>
    );
}