import { useNavigate } from "react-router-dom";
import { AdminSelectLanguage } from "./AdminSelectLanguage";
import axios from "../../axios";

export function AdminContent({ activeSection, data, setData, handleChangeLangauge }) {
    const navigate = useNavigate();

    const handlerAddButton = () => {
        const dataSchema = {};
        activeSection.fields.forEach(elem => dataSchema[elem] = '');

        sessionStorage.setItem('dataSchema', JSON.stringify(dataSchema));
        sessionStorage.setItem('currentName', activeSection.name);
        sessionStorage.setItem('currentApiRoute', activeSection.url);
        navigate('/admin/add');
    }

    const handlerRemoveButton = async (id) => {
        const question = window.confirm(`Delete ${activeSection.name}?`);

        if (question) {
            try {
                await axios.post(`/${activeSection.url}/remove/${id}`);
                const newData = data.filter(item => item.id !== id);
                setData(newData);
            } catch (error) {
                alert(error.response.data.message)
                console.log(error);
            }
        }
    }

    return (
        <div className="AdminContent">
            <div className="top-bar">
                <div className="title">
                    <h2>{activeSection.name}</h2>

                    {
                        activeSection.lang_btn_show && (
                            <AdminSelectLanguage handleChangeLangauge={handleChangeLangauge} />
                        )
                    }
                </div>

                <button className="add_btn" onClick={handlerAddButton}>
                    <i className="fa-solid fa-plus"></i>
                    add new {activeSection.name}
                </button>
            </div>

            <div className="main">
                {data.length !== 0 && <table>
                    <thead>
                        <tr>
                            {
                                Object.keys(data[0])
                                    .filter(key => key !== 'id' && key !== 'authorId' && key !== 'createdAt' && key !== 'updatedAt')
                                    .map(key => <th key={key}>{key}</th>)
                            }
                            <th>actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {data.map(item => (
                            <tr key={item.id}>
                                {
                                    Object.keys(item)
                                        .filter(key => key !== 'id' && key !== 'authorId' && key !== 'createdAt' && key !== 'updatedAt')
                                        .map((key, index) => (
                                            <td key={index}>
                                                {typeof item[key] === "string" ? (
                                                    item[key].match(/\.(jpeg|jpg|png|gif|webp)$/i) ? (
                                                        <a href={`${process.env.REACT_APP_BACKEND_URL}${item[key]}`} target="_blank" rel="noopener noreferrer">
                                                            <img src={`${process.env.REACT_APP_BACKEND_URL}${item[key]}`} alt="admin-img" />
                                                        </a>
                                                    ) : item[key].match(/\.(mp4|webm|ogg)$/i) ? (
                                                        <a href={`${process.env.REACT_APP_BACKEND_URL}${item[key]}`} target="_blank" rel="noopener noreferrer">
                                                            <video controls src={`${process.env.REACT_APP_BACKEND_URL}${item[key]}`} />
                                                        </a>
                                                    ) : (
                                                        item[key]
                                                    )
                                                ) : (
                                                    item[key]
                                                )}
                                            </td>
                                        ))
                                }
                                <td>
                                    <button className="edit-btn" onClick={() => navigate(`/admin/edit/${activeSection.url}/${item.id}`)}>
                                        <i className="fa-solid fa-pen-to-square"></i>
                                    </button>

                                    <button className="remove-btn" onClick={() => handlerRemoveButton(item.id)}>
                                        <i className="fa-solid fa-trash-can"></i>
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>}
            </div>
        </div>
    );
}