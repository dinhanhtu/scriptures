import { Fragment } from "react";
import Link from "next/link";
import glass from "../styles/scripture.module.css";

function Card(props) {
  return (
    <Fragment>
      <div className={glass.card}>
        <h1 className={glass.card_title}>{props.title}</h1>
        <p>{props.children}</p>
        <Link href={props.link}>{props.link_name}</Link>
      </div>
    </Fragment>
  );
}

export default Card;
