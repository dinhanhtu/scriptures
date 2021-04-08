import Link from "next/link";
import { useRouter } from "next/router";
import { getSlug } from "../../scriptures";
import glass from "../../styles/scripture.module.css";
import Card from "../../components/card";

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
      <Card
        title={`${scripture.name} - ${scripture.topic}`}
        link={`/scriptures/${scripture.next}`}
        link_name="Ngày tiếp theo"
      >
        <div dangerouslySetInnerHTML={{ __html: scripture.content }}></div>
      </Card>
    </div>
  );
}

export default getScripture;
