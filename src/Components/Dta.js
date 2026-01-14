import React, { useState, useEffect } from "react";

const Dta = () => {
  const [data, setData] = useState([]); // State to store fetched data
  const [loading, setLoading] = useState(true); // State to handle loading status
  const [error, setError] = useState(null); // State to store any error message

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("./profile.json"); // Fetch JSON file from public folder
        if (!response.ok) {
          throw new Error("Failed to fetch data");
        }
        const result = await response.json(); // Parse JSON response
        setData(result); // Update state with fetched data
      } catch (err) {
        setError(err.message); // Capture any errors
      } finally {
        setLoading(false); // End loading state
      }
    };

    fetchData(); // Fetch data when the component mounts
  }, []);

  if (loading) return <p>Loading...</p>; // Render loading message
  if (error) return <p>Error: {error}</p>; // Render error message

  return (
    <div><br/><br/><br/><br/>
      <h1>Dta</h1><br/>
      <table border="3" style={{ borderCollapse: "collapse", width: "70%" , height:"50px" , borderColor: "black",}}>
        <thead>
          <tr style={{ }}> 
            <th>Name</th>
            <th>Surname</th>
            <th>Number</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item, index) => (
            <tr key={index}>
              <td>{item.name}</td>
              <td>{item.surname}</td>
              <td>{item.number}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Dta;
