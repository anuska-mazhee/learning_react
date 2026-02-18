import { useState } from "react";

function FormPage() {
  const [firstName, setFirstName] = useState(""); // track first name
  const [email, setEmail] = useState("");         // track email

  const handleSubmit = (e) => {
    e.preventDefault();   // stop page refresh
    alert(`Submitted: ${firstName}, ${email}`); // show values for now
  };

  return (
    <div>
      <h1>Fill Out the Form</h1>
      <form onSubmit={handleSubmit}>

        <label>First Name:</label>
        <input
          type="text"
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
          placeholder="Enter your name"
        />

        <label>Email:</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
        />

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default FormPage;