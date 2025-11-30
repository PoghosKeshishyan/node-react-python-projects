import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Modal } from './Modal';
import axios from '../axios';

export function ContactUs({ contactUs }) {
    const [formData, setFormData] = useState({
        name: '', email: '', message: '',
    });

    const [showModal, serShowModal] = useState(false);
    const [modalText, setModalText] = useState('');

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({...formData, [name]: value});
    };

    const handleModal = () => serShowModal(!showModal);

    const handleSubmit = async (event) => {
        event.preventDefault();

        try {
            await axios.post('messages/add', formData);
            setModalText(contactUs.message_send_ok);
            serShowModal(true);
            setFormData({ name: '', email: '', message: '' });
        } catch (error) {
            console.error('Error sending message:', error);
            setModalText(contactUs.message_send_error);
            serShowModal(true);
        };
    };

    return (
        <div className='ContactUs' id='contact'>
            <h2 className='heading'>
                {contactUs.heading}
            </h2>

            {showModal && <Modal modalText={modalText} handleModal={handleModal} />}

            <div className='contact-container'>
                <div className='image'>
                    <img src={`${process.env.REACT_APP_BACKEND_URL}/${contactUs.img_url}`} alt={contactUs.heading} />

                    <Link to={contactUs.map_url} target='_blank' rel='noopener noreferrer'>
                        {contactUs.map_text}
                    </Link>
                </div>

                <div className='content'>
                    <h3>{contactUs.form_heading}</h3>

                    <form onSubmit={handleSubmit}>
                        <input type='text' placeholder={contactUs.form_input_name_placeholder} name='name' value={formData.name} onChange={handleChange} required />
                        <input type='email' placeholder={contactUs.form_input_email_placeholder} name='email' value={formData.email} onChange={handleChange} required />
                        <textarea placeholder={contactUs.form_textarea_placeholder} name='message' value={formData.message} onChange={handleChange} required />
                        <button type='submit' className='btn'>{contactUs.btn_text}</button>
                    </form>
                </div>
            </div>
        </div>
    );
}