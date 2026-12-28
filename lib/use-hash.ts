import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

/** The current #hash, kept in step with links and the browser's Back button. */
export function useHash() {
  const [hash, setHash] = useState("");
  const pathname = usePathname();

  useEffect(() => {
    const read = () => setHash(window.location.hash);
    read();
    window.addEventListener("hashchange", read);
    window.addEventListener("popstate", read);
    return () => {
      window.removeEventListener("hashchange", read);
      window.removeEventListener("popstate", read);
    };
  }, [pathname]);

  return hash;
}
