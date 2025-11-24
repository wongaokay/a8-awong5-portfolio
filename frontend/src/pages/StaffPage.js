import React, { useState } from 'react';
import StaffRow from "../components/StaffRow.js";

function StaffPage() {
    const [results, setResults] = useState([]);
    const fetchResults = () => {
        fetch("https://randomuser.me/api/?results=10")
          .then((response) => response.json())
          .then((response) => {
            setResults(response.results);
          })
          .catch(() => {
            alert("Error... the API server is having some issues")
          });
    };

    return (
      <>
        <h2>Staff</h2>
        <section>
        <article>
          <p class="centerButton">This page displays a table of random people—my "staff." Clicking "Request 10 staff members" will add 10 staff members information into the following table from the random user API.</p>

          <p class="centerButton">
          <button id="getServer" onClick={fetchResults}>Request 10 staff members</button>
          </p>

          <table>
              <caption>Staff Members</caption>
              <thead>
                  <tr>
                      <th>Portrait</th>
                      <th>Name/Email</th>
                      <th>Phone</th>
                      <th>City</th>
                  </tr>
              </thead>
              <tbody id="randomPerson">
                {results.map((person, i) => <StaffRow person={person} key={i} />)}
              </tbody>
          </table>
        </article>
        </section>
      </>
    );
}

export default StaffPage;
