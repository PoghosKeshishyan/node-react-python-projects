import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from '../../axios';

export function AdminCollectionFilesPage() {
    const [collectionFiles, setCollectionFiles] = useState(null);
    const [filteredCollectionFiles, setFilteredCollectionFiles] = useState(null);
    const initialFolder = sessionStorage.getItem('selectedFolder') || 'all';
    const [selectedFolder, setSelectedFolder] = useState(initialFolder);
    const [showCopiedTextId, setShowCopiedTextId] = useState(null);
    const navigate = useNavigate();
    const folders = [
        'all', 'header_content', 'slider', 'slider_controls',
        'about_us', 'gallery', 'reviews', 'contact_us',
    ];

    useEffect(() => {
        const loadingData = async () => {
            try {
                const response = await axios.get(`collection_files`);
                setCollectionFiles(response.data);

                if (selectedFolder === 'all') {
                    setFilteredCollectionFiles(response.data);
                } else {
                    const filteredResponse = response.data.filter(file => file.folder === selectedFolder);
                    setFilteredCollectionFiles(filteredResponse);
                }

            } catch (error) {
                console.error('Error loading data:', error);
            }
        };

        loadingData();
    }, [selectedFolder]);

    const handlerRemoveButton = async (id) => {
        const question = window.confirm(`Delete file?`);

        if (question) {
            await axios.post(`collection_files/remove/${id}`);
            const newCollectionFiles = collectionFiles.filter(file => file.id !== id);
            setCollectionFiles(newCollectionFiles);
            setFilteredCollectionFiles(newCollectionFiles);
        }
    };

    const handlerAddButton = () => {
        sessionStorage.setItem('currentName', 'Collection Files');
        sessionStorage.setItem('currentApiRoute', 'collection_files');
        navigate('/admin/add');
    };

    const handlerFolderButton = (folder) => {
        if (folder === 'all') {
            sessionStorage.setItem('selectedFolder', 'all');
            setFilteredCollectionFiles(collectionFiles);
            setSelectedFolder('all');
            return;
        }

        setSelectedFolder(folder);
        sessionStorage.setItem('selectedFolder', folder);

        const newFilteredCollectionFiles = collectionFiles.filter(item => item.folder === folder);
        setFilteredCollectionFiles(newFilteredCollectionFiles);
    }

    const copyToClipboard = (id, text) => {
        navigator.clipboard.writeText(text);
        const file = collectionFiles.find(item => item.id === id);
        setShowCopiedTextId(file.id);
        setTimeout(() => setShowCopiedTextId(null), 3000)
    };

    return (
        <div className="AdminCollectionFilesPage">
            <h2 className="title">
                <p>Collection Files</p>

                <button className="add_btn" onClick={handlerAddButton}>
                    <i className="fa-solid fa-plus"></i>
                    Add new files
                </button>
            </h2>

            <div className="folders">
                {folders.map(folder => (
                    <button
                        key={folder}
                        className={`folder ${selectedFolder === folder ? 'active' : ''}`}
                        onClick={() => handlerFolderButton(folder)}
                    >
                        {folder}
                    </button>
                ))}
            </div>

            {filteredCollectionFiles && <table>
                <thead>
                    <tr>
                        <th>folder</th>
                        <th>file_url</th>
                        <th>file</th>
                        <th>actions</th>
                    </tr>
                </thead>
                <tbody>
                    {filteredCollectionFiles.map(item => (
                        <tr key={item.id}>
                            <td>{item.folder}</td>
                            <td className="copy-area">
                                {item.file_url}

                                <button>
                                    {showCopiedTextId === item.id && <span>Copied</span>}
                                    <i
                                        className="fa-solid fa-copy"
                                        onClick={() => copyToClipboard(item.id, item.file_url)}
                                    ></i>
                                </button>
                            </td>
                            <td>
                                {item.file_url.match(/\.(jpeg|jpg|png|gif|webp)$/i) && (
                                    <a href={`${process.env.REACT_APP_BACKEND_URL}${item.file_url}`} target="_blank" rel="noopener noreferrer">
                                        <img
                                            width={100}
                                            alt="admin-img"
                                            src={`${process.env.REACT_APP_BACKEND_URL}${item.file_url}`}
                                        />
                                    </a>
                                )}

                                {
                                    item.file_url.match(/\.(mp4|webm|ogg)$/i) && (
                                        <a href={`${process.env.REACT_APP_BACKEND_URL}${item.file_url}`} target="_blank" rel="noopener noreferrer">
                                            <video
                                                controls
                                                width={100}
                                                src={`${process.env.REACT_APP_BACKEND_URL}${item.file_url}`}
                                            />
                                        </a>
                                    )
                                }
                            </td>

                            <td>
                                <button className="edit-btn" onClick={() => navigate(`/admin/edit/collection_files/${item.id}`)}>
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
    )
}