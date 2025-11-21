import React from "react";

export type ListItemPropsType = {
  id: number,
  name: string,
  setDetails: React.Dispatch<React.SetStateAction<DetailsPropsType | undefined>>
};

export type ListType = Array<ListItemPropsType>;

export type DetailsPropsType = {
  info: {
    id: number,
    name: string
  }
};

export type DetailsContentPropsType = {
  id: number,
  name: string,
  avatar: string,
  details: {
    city: string,
    company: string,
    position: string
  }
}
