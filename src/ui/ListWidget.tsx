import { useEffect, useState, ReactNode } from "react";
import { ListItem } from "./ListItem";
import { DetailsPropsType, ListType } from "../common/list-components-types";
import { Details } from "./Details";


export const ListWidget = () => {
  const [list, setList] = useState<ListType>([]);
  const [details, setDetails] = useState<DetailsPropsType | undefined>(undefined);

  useEffect(() => {
    (async () => {
      try {
        const response = await fetch(`${import.meta.env.VITE_APP_LIST_URL}/users.json`);
        if (!response.ok) throw new Error(response.statusText);
        const list = await response.json();
        setList(list);
      } catch (e) {
        console.error(e);
      }
    })();
    // return () => {};
  }, [list]);

  const view: Array<ReactNode> = list.map(elem => {
    return <ListItem name={elem.name} key={elem.id} id={elem.id} setDetails={setDetails}/>
  });

  return (
    <div className="list-widget">
      <ul className="list-container">
        {view}
      </ul>
      {details && <Details {...details}/>}
    </div>
  );
};
