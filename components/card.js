import { Fragment } from "react";
import Link from "next/link";

function Card(props) {
  return (
    <Fragment>
      <div className="w-auto h-auto p-3 rounded-2xl bg-white bg-opacity-70 backdrop-filter backdrop-blur-lg">
        <h1 className="mt-0 mb-2 text-xl">{props.title}</h1>
        <p className="my-2">{props.children}</p>
        <Link href={props.link}>
          <a>{props.link_name}</a>
        </Link>
      </div>
    </Fragment>
  );
}

export default Card;
