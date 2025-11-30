import '../styles/Footer.css';

export function Footer({ footerData }) {
    return (
        <footer>
            <div className="container">
                <div className="row">
                    <div className="social-links">
                        {
                            footerData.footer_social_links.map(item => (
                                <a
                                    key={item.id}
                                    href={item.url}
                                    target="_blank"
                                    className="link"
                                    rel="noopener noreferrer"
                                    style={{ backgroundImage: `url(${item.image})` }}
                                >
                                    <span className="sr-only">{item.url}</span>
                                </a>
                            ))
                        }
                    </div>

                    <div className="info">
                        <address>{footerData.footer_feedback.address}</address>

                        <a href={`tel:${footerData.footer_feedback.phone}`} className="btn green">
                            {footerData.footer_feedback.btn_text}
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
}