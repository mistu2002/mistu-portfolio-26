import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

/**
 * Changes the #hash on the current page. Setting location.hash instead leaves a history
 * entry Next.js does not recognise, and Back to it from another page gets stuck.
 */
export function goToHash(hash: string) {
  window.history.pushState(null, "", hash || "/");
  window.dispatchEvent(new Event("hashchange"));
}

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
