import { useEffect, useState } from "react";

export default function useGeolocation() {
  const [location, setLocation] = useState({ latitude: null, longitude: null });

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      pos => setLocation({
        latitude: pos.coords.latitude,
        longitude: pos.coords.longitude
      }),
      err => console.error(err)
    );
  }, []);

  return location;
}
