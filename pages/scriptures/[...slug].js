import Link from "next/link";
import { useRouter } from "next/router";
import { getSlug } from "../../scriptures";
import glass from "../../styles/scripture.module.css";

function getScripture() {
  const router = useRouter();

  const slug = router.query.slug;

  if (!slug) {
    return <p>No scripture found!</p>;
  }

  const scripture = getSlug(slug[0]);

  if (!scripture) {
    return <p>No scripture found!</p>;
  }

  return (
    <div>
      <img
        class="shape"
        src="https://s3.us-east-2.amazonaws.com/ui.glass/shape.svg"
        alt=""
      ></img>
      <div className={glass.card}>
        <h1 className={glass.card_title}>
          {scripture.name} - {scripture.topic}
        </h1>
        <p>
          <div dangerouslySetInnerHTML={{ __html: scripture.content }}></div>
        </p>
        <Link href={`/scriptures/${scripture.next}`}>Ngày tiếp theo ..</Link>
      </div>
    </div>
  );
}

export default getScripture;
