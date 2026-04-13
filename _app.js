import "@/styles/bootstrap.min.css";
import { useEffect } from "react";
import RouteGuard from "@/components/RouteGuard";

function MyApp({ Component, pageProps }) {
  useEffect(() => {
    import("bootstrap/dist/js/bootstrap.bundle.min.js");
  }, []);

  return (
    <RouteGuard>
      <Component {...pageProps} />
    </RouteGuard>
  );
}

export default MyApp;
