import { useState } from "react";
import useFetch from "../hooks/useFetch";

function FetchDemo() {
  const [userId, setUserId] = useState(1);
  const { data, loading, error } = useFetch(
    `https://jsonplaceholder.typicode.com/users/${userId}`
  );

  return (
    <div>
      <h2>useFetch</h2>
      <p>Fetches data from an API. Handles loading state and errors. Cancels the request if the component unmounts.</p>
      <label>
        User ID (1–10):
        <input
          type="number"
          min="1"
          max="10"
          value={userId}
          onChange={(e) => setUserId(e.target.value)}
        />
      </label>

      {loading && <p>Loading...</p>}
      {error && <p>Error: {error}</p>}
      {data && !loading && (
        <ul>
          <li>Name: {data.name}</li>
          <li>Email: {data.email}</li>
          <li>Phone: {data.phone}</li>
          <li>Website: {data.website}</li>
        </ul>
      )}
    </div>
  );
}

export default FetchDemo;
