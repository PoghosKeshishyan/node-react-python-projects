import { useEffect, useState } from "react";
import axios from '../../axios';

export function AdminMessagesPage() {
    const [data, setData] = useState([]);

    useEffect(() => {
        const loadingData = async () => {
            const res = await axios.get('messages');
            setData(res.data);
        };

        loadingData();
    }, []);

    const handlerRemoveButton = async (id) => {
        const confirm = window.confirm('Are you sure you want to delete this message?');

        if (confirm) {
            try {
                await axios.post(`messages/remove/${id}`);
                setData(data.filter(item => item.id !== id));
            } catch (error) {
                alert(error.response.data.message);
                console.log(error);
            }
        }
    };

    return (
        <div className="AdminMessagesPage">
            <h1 className="title">✅ Messages Dashboard – Stay Updated with Client Requests</h1>

            <table>
                <thead>
                    <tr>
                        <th>№</th>
                        <th>Client Name</th>
                        <th>Client Email</th>
                        <th>Client Message</th>
                        <th>Message Send Date</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>
                    {data.map((item, index) => (
                        <tr key={index}>
                            <td>{index + 1}</td>
                            <td>{item.name}</td>
                            <td>{item.email}</td>
                            <td>{item.message}</td>
                            <td>{item.createdAt.split('T')[0]}, {item.createdAt.split('T')[1].split('.')[0]}</td>
                            <td>
                                <i 
                                    id="remove-btn"
                                    className="fa-solid fa-trash-can" 
                                    onClick={() => handlerRemoveButton(item.id)}
                                />
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}