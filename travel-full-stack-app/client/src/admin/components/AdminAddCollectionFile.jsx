
export function AdminAddCollectionFile({ handleChange, handleFileChange, files }) {
    const selectedFolder = sessionStorage.getItem('selectedFolder');

    const folders = [
        'header_content', 'slider', 'slider_controls',
        'about_us', 'gallery', 'reviews', 'contact_us',
    ];

    return (
        <div className="AdminAddCollectionFile">
            <div className="form-group">
                <label className="form-label">Folder Name</label>
                <select name="folder" defaultValue={selectedFolder || 'Choose folder name'} onChange={handleChange}>
                    <option value='Choose folder name'>Choose folder name</option>
                    {folders.map(item => (
                        <option key={item} value={item}>{item}</option>
                    ))}
                </select>
            </div>

            <div className="form-group">
                <label className="form-label">Upload Files</label>
                <input type="file" id="file-upload" name="file" multiple onChange={handleFileChange} />
                <label htmlFor="file-upload" className="file-upload-label">Choose Files</label>
            </div>

            {files.length > 0 && (
                <div className="file-list">
                    {files.map((file, index) => (
                        <div key={index} className="file">
                            {file.type.startsWith("image/") && (
                                <div className="image">
                                    <img
                                        src={URL.createObjectURL(file)}
                                        alt={file.name}
                                        className="image-preview"
                                    />
                                </div>
                            )}

                            {file.type.startsWith("video/") && (
                                <video
                                    controls
                                    src={URL.createObjectURL(file)}
                                    alt={file.name}
                                    className="video-preview"
                                />
                            )}

                            <p>{file.name}</p>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}