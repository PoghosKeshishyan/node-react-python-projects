export function Modal({ modalText, handleModal }) {
  return (
    <div className="Modal">
      <p>{modalText}</p>
      <button className="btn" onClick={handleModal}>OK</button>
    </div>
  );
}