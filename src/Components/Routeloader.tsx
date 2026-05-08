import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import "../Components/Styles/Ui/Routeloader.scss"

const RouteLoader = ({ children }: any) => {
  const location = useLocation();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);

    const timer = setTimeout(() => {
      setLoading(false);
    }, 500);

    return () => clearTimeout(timer);
  }, [location]);

  return (
    <>
      {loading && (
        <div className="page-loader">
          <div className="spinner"></div>
          <p>Loading...</p>
        </div>
      )}
      {children}
    </>
  );
};

export default RouteLoader;