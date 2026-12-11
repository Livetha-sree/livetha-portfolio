import { useEffect } from "react";

export function useDocumentTitle(pageTitle) {
  useEffect(() => {
    document.title = pageTitle
      ? `${pageTitle} · Livetha Sree`
      : "Livetha Sree · AI & Data Science";
  }, [pageTitle]);
}
