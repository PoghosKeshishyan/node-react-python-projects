import '../styles/Feedback.css';

export function Feedback({ feedbackData }) {
    return (
        <div className='Feedback container'>
            <h2 className="heading">{feedbackData.feedback_heading.heading}</h2>

            <div className="boxes">
                {
                    feedbackData.feedback_contacts.map(item => (
                        <div className="box" key={item.id}>
                            <div className="content">
                                <h3 className="title">{item.title}</h3>
                                <p className="descr">{item.descr}</p>
                                
                                <a href={item.btn_url} className="btn white">
                                    {item.btn_text}
                                </a>
                            </div>

                            <img src={item.image} alt="icon" />
                        </div>
                    ))
                }
            </div>
        </div>
    );
}