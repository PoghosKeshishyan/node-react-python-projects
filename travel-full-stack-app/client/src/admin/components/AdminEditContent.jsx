export function AdminEditContent({ data, handleChange }) {
    return (
        <div className="AdminEditContent">
            {Object.keys(data).map((key) => (
                !["id", "authorId", "createdAt", "updatedAt"].includes(key) && (
                    <div className="form-group" key={key}>
                        <label className="form-label">{key}</label>
                        <input
                            required
                            type="text"
                            name={key}
                            value={data[key]} // Display pre-filled data
                            onChange={handleChange}
                        />
                    </div>
                )
            ))}
        </div>
    );
}