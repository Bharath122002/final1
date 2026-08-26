import { useEffect, useState } from "react";

function useHotels() {

  const [hotels, setHotels] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  useEffect(() => {

    const fetchHotels = async () => {

      try {

        setLoading(true);

        const response = await fetch(
          "https://dummyjson.com/products?limit=12"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch hotels");
        }

        const data = await response.json();

        setHotels(data.products);

      } catch (error) {

        setError(error.message);

      } finally {

        setLoading(false);

      }
    };

    fetchHotels();

  }, []);

  return {
    hotels,
    loading,
    error
  };
}

export default useHotels;