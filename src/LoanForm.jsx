import { useState } from "react";
import "./FormStyles.css";
import Modal from "./Modal";

export default function LoanForm() {
  const [showModal, setShowModal] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);
  const [loanInputs, setLoanInputs] = useState({
    name: "",
    phoneNumber: "",
    age: "",
    isEmployee: false,
    salaryRange: "",
  });

  const isFormValid =
    loanInputs.name !== "" &&
    loanInputs.phoneNumber !== "" &&
    loanInputs.age !== "";

  function handleFormSubmit(e) {
    e.preventDefault();
    setErrorMessage(null);

    const { phoneNumber, age } = loanInputs;

    if (phoneNumber.length < 11 && (Number(age) < 18 || Number(age) > 100)) {
      setErrorMessage(
        "The phone number must be at least 11 digits, and the age must be between 18 and 100."
      );
    } else if (phoneNumber.length < 11) {
      setErrorMessage("The phone number must be at least 11 digits.");
    } else if (Number(age) < 18 || Number(age) > 100) {
      setErrorMessage("The age must be between 18 and 100.");
    }

    setShowModal(true);
  }

  return (
    <div className="loan-form" onClick={() => showModal && setShowModal(false)}>
      <form className="form">
        <h1>Requesting a Loan</h1>
        <hr />
        <label>Name:</label>
        <input
          type="text"
          value={loanInputs.name}
          onChange={(e) =>
            setLoanInputs({ ...loanInputs, name: e.target.value })
          }
        />

        <label>Phone Number:</label>
        <input
          type="text"
          value={loanInputs.phoneNumber}
          onChange={(e) =>
            setLoanInputs({ ...loanInputs, phoneNumber: e.target.value })
          }
        />

        <label>Age:</label>
        <input
          type="number"
          value={loanInputs.age}
          onChange={(e) =>
            setLoanInputs({ ...loanInputs, age: e.target.value })
          }
        />

        <label style={{ marginTop: "30px" }}>Are you an employee?</label>
        <input
          type="checkbox"
          checked={loanInputs.isEmployee}
          onChange={(e) =>
            setLoanInputs({ ...loanInputs, isEmployee: e.target.checked })
          }
        />

        <label className="form-label">Salary:</label>
        <select
          value={loanInputs.salaryRange}
          onChange={(e) =>
            setLoanInputs({ ...loanInputs, salaryRange: e.target.value })
          }
        >
          <option>less than 500$</option>
          <option>between 500$ and 2000$</option>
          <option>above 2000$</option>
        </select>

        <button
          className="submit-loan"
          id={!isFormValid && "disabled"}
          disabled={!isFormValid}
          onClick={handleFormSubmit}
        >
          Submit
        </button>
      </form>
      <Modal isVisible={showModal} errorMessage={errorMessage} />
    </div>
  );
}
