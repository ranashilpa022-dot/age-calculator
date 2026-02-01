import React, { useState } from "react";
import "./AgeCalculator.css";

const AgeCalculator = () => {
  const [dob, setDob] = useState("");
  const [calculatedAge, setCalculatedAge] = useState(null);
  const [error, setError] = useState("");

  const calculateAge = () => {
    if (!dob) {
      setError("Please select your Date of Birth");
      return;
    }

    const birthDate = new Date(dob);
    const today = new Date();

    if (birthDate > today) {
      setError("Date of Birth cannot be in the future");
      return;
    }

    setError("");

    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();

    if (
      monthDiff < 0 ||
      (monthDiff === 0 && today.getDate() < birthDate.getDate())
    ) {
      age--;
    }

    setCalculatedAge(age);
  };

  return (
    <div className="container">
      <h2 className="heading">🎂 Age Calculator</h2>
      <p className="para">Enter your date of birth to calculate your age</p>

      <div className="container-middle">
        <div className="right">
          <label className="label">Date of Birth</label>

          <input
            className="date"
            type="date"
            value={dob}
            onChange={(e) => setDob(e.target.value)}
          />

          {error && <p className="error">{error}</p>}

          <div className="button_div">
            <button
              className="button_65"
              onClick={calculateAge}
              disabled={!dob}
            >
              Calculate Age
            </button>
          </div>
        </div>

        <div className="left">
          {calculatedAge !== null ? (
            <>
              <p className="result-text">Your Age</p>
              <h1>{calculatedAge}</h1>
              <span className="years">Years</span>
            </>
          ) : (
            <p className="placeholder">Result will appear here</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default AgeCalculator;
