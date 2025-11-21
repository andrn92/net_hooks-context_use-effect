import { ListItemPropsType } from "../common/list-components-types";

export const ListItem = ({name, id, setDetails}: ListItemPropsType) => {
  const onClick = () => setDetails({info: {name, id}});

  return (
    <li className="list-item" onClick={onClick}>
      <p className="list-item_name" id={`${id}`}>{name}</p>
    </li>
  );
};
