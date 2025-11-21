import { DetailsContentPropsType } from "../common/list-components-types";

export const DetailsContent = ({id, name, avatar, details}: DetailsContentPropsType) => {
  return (
    <div className="ditails-content">
      <img className="ditails-content_avatar" src={avatar} key={id} alt="" />
      <div className="ditails-content_name">{name}</div>
      <div className="details-content_item ditails-content_city">City: {details.city}</div>
      <div className="details-content_item ditails-content_company">Company: {details.company}</div>
      <div className="details-content_item ditails-content_position">Position: {details.position}</div>
    </div>
  );
};

