import { useEffect, useState } from "react";
import { DetailsPropsType, DetailsContentPropsType } from "../common/list-components-types";
import { DetailsContent } from "./DetailsContent";


export const Details = ({info: {id, name}}: DetailsPropsType) => {
  const [content, setContent] = useState<DetailsContentPropsType | undefined>(undefined);
  const [loading, setLoading] = useState(true);
    
  useEffect(() => {
    (async () => {
      try {
        const response = await fetch(`${import.meta.env.VITE_APP_LIST_URL}/${id}.json`);
        const detailsContent = await response.json();
        setContent(detailsContent);          
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    })();
    return () => {
      setLoading(true);
    };
  }, [id]);
    
  return (
    <div className="details-container">
      {loading && <p className="loading">Contact of {name} is loading...</p>}
      {!loading && content && <DetailsContent {...content} />}
    </div>
  );
};

