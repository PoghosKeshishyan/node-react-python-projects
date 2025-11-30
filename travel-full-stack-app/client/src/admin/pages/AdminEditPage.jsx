import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { AdminLoading } from "../components/AdminLoading";
import { AdminEditContent } from "../components/AdminEditContent";
import { AdminEditCollectionFiles } from "../components/AdminEditCollectionFiles";
import axios from "../../axios";

export function AdminEditPage() {
    const [data, setData] = useState(null);
    const [files, setFiles] = useState([]);
    const [loading, setLoading] = useState(true);
    const { section, id } = useParams();
    const navigate = useNavigate();

    useEffect(() => {
        const loadingData = async () => {
            try {
                const response = await axios.get(`${section}/${id}`);
                setData(response.data);
                setLoading(false);
            } catch (error) {
                console.error("Failed to load data:", error);
            }
        };

        loadingData();
    }, [section, id]);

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
            if (section === "collection_files") {
                const formData = new FormData();
                formData.append("folder", data.folder || "");

                files.forEach((file) => {
                    formData.append("file", file);
                });

                await axios.put(`${section}/edit/${id}`, formData, {
                    headers: { "Content-Type": "multipart/form-data" },
                });
            } else {
                await axios.put(`${section}/edit/${id}`, data);
            }

            navigate('/admin');
        } catch (error) {
            alert("Failed to update data: " + (error.response?.data?.message || error.message));
            console.log(error);
        }
    };

    return (
        <div className="AdminEditPage">
            <h2 className="title">Edit {section}</h2>

            <button className="go-back-btn" onClick={() => navigate(-1)}>
                <i className='fa-solid fa-arrow-left'></i>
            </button>

            {loading && <AdminLoading />}

            {data && (
                <form onSubmit={handleSubmit}>
                    {section === 'collection_files' ? (
                        <AdminEditCollectionFiles 
                            data={data} 
                            files={files} 
                            handleChange={handleChange} 
                            handleFileChange={handleFileChange} 
                        />
                    ) : (
                        <AdminEditContent 
                            data={data} 
                            handleChange={handleChange} 
                        />
                    )}

                    <button type="submit" className="save-btn">Save Changes</button>
                </form>
            )}
        </div>
    );
}