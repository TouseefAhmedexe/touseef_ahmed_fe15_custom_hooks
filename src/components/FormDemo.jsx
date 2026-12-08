import { useState } from "react";
import useForm from "../hooks/useForm";

function validate(values) {
  const errors = {};
  if (!values.name.trim()) {
    errors.name = "Name is required";
  }
  if (!values.email.trim()) {
    errors.email = "Email is required";
  } else if (!values.email.includes("@")) {
    errors.email = "Email must contain @";
  }
  if (!values.password) {
    errors.password = "Password is required";
  } else if (values.password.length < 6) {
    errors.password = "Password must be at least 6 characters";
  }
  return errors;
}

function FormDemo() {
  const [submitted, setSubmitted] = useState(false);

  const { values, errors, handleChange, handleSubmit, resetForm } = useForm(
    { name: "", email: "", password: "" },
    validate
  );

  function onSubmit(formValues) {
    setSubmitted(true);
    console.log("Form submitted:", formValues);
  }

  return (
    <div>
      <h2>useForm</h2>
      <p>Manages form field values and runs validation before submission.</p>

      {submitted && <p>Form submitted successfully!</p>}

      <form onSubmit={handleSubmit(onSubmit)}>
        <div>
          <label>Name</label>
          <input
            type="text"
            name="name"
            value={values.name}
            onChange={handleChange}
          />
          {errors.name && <span>{errors.name}</span>}
        </div>

        <div>
          <label>Email</label>
          <input
            type="text"
            name="email"
            value={values.email}
            onChange={handleChange}
          />
          {errors.email && <span>{errors.email}</span>}
        </div>

        <div>
          <label>Password</label>
          <input
            type="password"
            name="password"
            value={values.password}
            onChange={handleChange}
          />
          {errors.password && <span>{errors.password}</span>}
        </div>

        <button type="submit">Submit</button>
        <button type="button" onClick={() => { resetForm(); setSubmitted(false); }}>
          Reset
        </button>
      </form>
    </div>
  );
}

export default FormDemo;
