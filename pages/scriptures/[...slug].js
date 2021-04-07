import Link from "next/link";
import { useRouter } from "next/router";
import { getSlug } from "../../scriptures";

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
      <h1>
        {scripture.name} - {scripture.topic}
      </h1>
      <div dangerouslySetInnerHTML={{ __html: scripture.content }}></div>
      <Link href={`/scriptures/${scripture.next}`}>Ngày tiếp theo ..</Link>
    </div>
  );
}

export default getScripture;
