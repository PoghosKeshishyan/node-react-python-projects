
export function AdminAddContent({ data, handleChange }) {
    return (
        <div className="AdminAddContent">
            {Object.keys(data).map((key) => (
                <div className="form-group" key={key}>
                    <label className="form-label">{key}</label>
                    <input
                        required
                        type="text"
                        name={key}
                        value={data[key]}
                        onChange={handleChange}
                    />
                </div>
            ))}
        </div>
    )
}
