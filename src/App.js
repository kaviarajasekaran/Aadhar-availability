import React, { useState } from "react";

function App() {
  const [showFront, setShowFront] = useState(true);
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [aadhar, setAadhar] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");

  const formatAadhaar = (num) => {
    return num.replace(/\D/g, "").replace(/(.{4})/g, "$1 ").trim();
  };

  return (
    <div style={{ fontFamily: "Arial", textAlign: "center", padding: 20 }}>
      <h2>Aadhaar Card Generator</h2>

      {/* Inputs */}
      <div style={{ maxWidth: 400, margin: "auto", textAlign: "left" }}>
        <label>Name:</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="John"
          style={{ width: "100%", marginBottom: 10, padding: 5 }}
        />

        <label>Age:</label>
        <input
          type="number"
          value={age}
          onChange={(e) => setAge(e.target.value)}
          placeholder="20"
          style={{ width: "100%", marginBottom: 10, padding: 5 }}
        />

        <label>Gender:</label>
        <select
          value={gender}
          onChange={(e) => setGender(e.target.value)}
          style={{ width: "100%", marginBottom: 10, padding: 5 }}
        >
          <option value="">Select Gender</option>
          <option>Male</option>
          <option>Female</option>
          <option>Other</option>
        </select>

        <label>Aadhaar Number:</label>
        <input
          type="text"
          maxLength={12}
          value={aadhar}
          onChange={(e) => {
            const val = e.target.value.replace(/\D/g, "");
            setAadhar(val);
          }}
          placeholder="478545632145"
          style={{ width: "100%", marginBottom: 10, padding: 5 }}
        />

        <label>Address:</label>
        <textarea
          rows={3}
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          placeholder="67 nv street, NYC - 2"
          style={{ width: "100%", marginBottom: 10, padding: 5 }}
        />

        <label>Phone Number:</label>
        <input
          type="tel"
          maxLength={10}
          value={phone}
          onChange={(e) => {
            const val = e.target.value.replace(/\D/g, "");
            setPhone(val);
          }}
          placeholder="7412587845"
          style={{ width: "100%", marginBottom: 10, padding: 5 }}
        />
      </div>

      {/* Card */}
      <div
        style={{
          width: 350,
          margin: "20px auto",
          padding: 20,
          borderRadius: 10,
          border: "1px solid #ccc",
          backgroundColor: "#fff",
          userSelect: "none",
        }}
      >
        {showFront ? (
          <div>
            <h3 style={{ color: "red" }}>GOVERNMENT OF INDIA</h3>
            <p><b>Name:</b> {name || "John"}</p>
            <p><b>Age:</b> {age || "20"} Years</p>
            <p><b>Gender:</b> {gender || "Male"}</p>
            <p style={{ fontWeight: "bold", fontSize: 20, letterSpacing: 4 }}>
              {aadhar ? formatAadhaar(aadhar) : "4785 4563 2145 6"}
            </p>
            <p style={{ fontStyle: "italic", color: "#666" }}>Mera Aadhaar, Meri Pehchan</p>
          </div>
        ) : (
          <div>
            <h4>Address:</h4>
            <p>{address || "67 nv street, NYC - 2"}</p>
            <p><b>Phone No:</b> {phone || "7412587845"}</p>
            <p style={{ color: "blue", textDecoration: "underline" }}>
              www.uidai.gov.in
            </p>
          </div>
        )}
      </div>

      {/* Toggle Button */}
      <button
        onClick={() => setShowFront(!showFront)}
        style={{
          marginTop: 20,
          padding: "10px 30px",
          borderRadius: 25,
          border: "none",
          cursor: "pointer",
          backgroundColor: "#007bff",
          color: "white",
          fontSize: 16,
        }}
      >
        {showFront ? "Show Back View ↻" : "Show Front View ↺"}
      </button>
    </div>
  );
}

export default App;
