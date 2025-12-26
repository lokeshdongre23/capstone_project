import { fetchDestinations } from "../services/api";
import React, { useEffect, useState } from "react";

function DestinationListPage() {
  const [destinations, setDestinations] = useState([]);

  useEffect(() => {
    const getDestinations = async () => {
      try {
        const { data } = await fetchDestinations();
        setDestinations(data);
      } catch (error) {
        console.error("Error fetching destinations:", error);
      }
    };

    getDestinations();
  }, []);

  return (
    <div>
      <h1>All Destinations</h1>
      <ul>
        {destinations.map((destination) => (
          <li key={destination._id}>{destination.dname}</li>
        ))}
      </ul>
    </div>
  );
}

export default DestinationListPage;
