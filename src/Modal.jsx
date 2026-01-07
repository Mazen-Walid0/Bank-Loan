export default function Modal({ isVisible, errorMessage = null }) {
  return (
    isVisible && (
      <div className="modal">
        <div className="modal-content">
          {/* <h1>The Form Has Been Submitted Successfully</h1> */}
          <h1 style={{ color: errorMessage ? "red" : "green" }}>
            {errorMessage != null
              ? errorMessage
              : "The Form Has Been Submitted Successfully"}
          </h1>
        </div>
      </div>
    )
  );
}
