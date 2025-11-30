import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { AdminAddCollectionFile } from "../components/AdminAddCollectionFile";
import { AdminAddContent } from "../components/AdminAddContent";
import axios from "../../axios";

export function AdminAddPage() {
    const [data, setData] = useState(() => {
        const savedData = sessionStorage.getItem('dataSchema');
        return savedData ? JSON.parse(savedData) : {};
    });

    const [files, setFiles] = useState([]);
    const currentName = sessionStorage.getItem('currentName');
    const currentApiRoute = sessionStorage.getItem('currentApiRoute');
    const selectedFolder = sessionStorage.getItem('selectedFolder')

    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value } = e.target;
        setData((prev) => ({ ...prev, [name]: value }));
    };

    const handleFileChange = (e) => {
        const selectedFiles = Array.from(e.target.files);
        setFiles(selectedFiles);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            if (currentApiRoute === "collection_files") {
                const formData = new FormData();
                formData.append("folder", selectedFolder);

                files.forEach((file) => {
                    formData.append("file", file);
                });

                await axios.post(`${currentApiRoute}/add`, formData, {
                    headers: { "Content-Type": "multipart/form-data" },
                });
            } else {
                await axios.post(`${currentApiRoute}/add`, data);
            }

            navigate(-1);
        } catch (error) {
            alert("Failed to add data: " + (error.response?.data?.message || error.message));
            console.log(error);
        }
    };

    return (
        <div className="AdminAddPage">
            <h2 className="title">Add new {currentName}</h2>

            <button className="go-back-btn" onClick={() => navigate(-1)}>
                <i className='fa-solid fa-arrow-left'></i>
            </button>

            <form onSubmit={handleSubmit}>
                {currentApiRoute === 'collection_files' ? (
                    <AdminAddCollectionFile 
                      handleChange={handleChange} 
                      handleFileChange={handleFileChange} 
                      files={files} 
                    />
                ) : (
                    <AdminAddContent data={data} handleChange={handleChange} />
                )}


                <button type="submit" className="save-btn">Add new {currentName}</button>
            </form>
        </div>
    );
}