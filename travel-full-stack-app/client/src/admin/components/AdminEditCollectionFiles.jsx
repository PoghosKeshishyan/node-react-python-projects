import { useState, useEffect } from "react";

export function AdminEditCollectionFiles({ data, handleChange, handleFileChange }) {
    const folders = [
        'header_content', 'slider', 'slider_controls',
        'about_us', 'gallery', 'reviews', 'contact_us',
    ];

    const [preview, setPreview] = useState(null);

    useEffect(() => {
        if (data.file_url) {
            setPreview(`${process.env.REACT_APP_BACKEND_URL}/${data.file_url}`);
        }
    }, [data.file_url]);

    const handleLocalFileChange = (event) => {
        handleFileChange(event);

        const file = event.target.files[0];
        
        if (file) {
            const objectURL = URL.createObjectURL(file);
            setPreview(objectURL);
        }
    };

    return (
        <div className="AdminEditCollectionFiles">
            <div className="form-group">
                <label className="form-label">Folder</label>
                <select name="folder" defaultValue={data.folder} onChange={handleChange}>
                    <option value='' disabled>Choose folder name</option>
                    {folders.map(item => (
                        <option key={item} value={item}>{item}</option>
                    ))}
                </select>
            </div>

            <div className="form-group">
                <label className="form-label">Upload Files</label>
                <input type="file" id="file-upload" name="file" multiple onChange={handleLocalFileChange} />
                <label htmlFor="file-upload" className="file-upload-label">Choose Files</label>
            </div>

            {preview && (
                <div className="file-preview">
                    {preview.match(/\.(mp4|webm|ogg|avi|mov|mkv)$/i) ? (
                        <video controls className="video-preview" src={preview} width={300} />
                    ) : (
                        <img alt="Preview" className="image-preview" src={preview} width={100} />
                    )}
                </div>
            )}
        </div>
    );
}
