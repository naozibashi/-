import Link from "next/link";

export default function WorksPage() {
  return (
    <main className="p-4">
      <h1>我的建筑作品</h1>

      <ul>
        <li>
          <Link href="/works/art-museum">
            折光艺术馆
          </Link>
        </li>

        <li>
          <Link href="/works/tree-house">
            树下的家
          </Link>
        </li>
      </ul>
    </main>
  );
}