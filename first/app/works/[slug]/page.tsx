// ① 文件夹 works 决定网址中的固定部分 /works/；[slug] 表示后面一段网址可以变化。
// 例如访问 /works/tree-house 时，Next.js 会把 "tree-house" 放进名为 slug 的参数里。
// notFound 是 Next.js 提供的 404 工具，找不到作品时会用到。
import { notFound } from "next/navigation";

// ② projects 是这份作品清单的变量名，和上面的 works 文件夹没有特殊关系。
// [] 表示清单；每个 { ... } 是一件作品。slug 是网址代号，title 是标题，description 是简介。
const projects = [
  { slug: "art-museum", title: "折光艺术馆", description: "用折墙把日光引进展厅。" },
  { slug: "tree-house", title: "树下的家", description: "围绕院里的大树布置住宅。" },
];

// ③ Next.js 会按这个固定函数名，查看清单里有哪些作品地址。
// map 逐件处理 projects（全部作品）；project 表示本次正在处理的那一件作品。
// project.slug 取得当前作品的网址代号。
// ({ slug: project.slug })标识每次只取出作品的 slug，去掉title和description等信息
// ，组成 { slug: 作品代号 }，交给 Next.js。
// 第一次：{ slug: "art-museum" }
// 第二次：{ slug: "tree-house" }
// 所以整行最后得到：[{ slug: "art-museum" },{ slug: "tree-house" }]
export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

// ④ WorkPage 是显示一件作品详情的页面函数，访问作品地址时由 Next.js 调用。
// params 是 Next.js 传来的网址参数；冒号右边是 TypeScript 对它的类型说明。
// params:Promise<{ slug: string }> 表示（TypeScript类型说明，不是实际执行的主要逻辑。） ————
// params：稍后会得到一个对象；这个对象里有 slug；slug 的内容是文字。
// async 让函数可以用 await 等 params 准备好。
export default async function WorkPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  // 访问 /works/tree-house 时，await（等待） params 后会拿到 { slug: "tree-house" }。
  // 即，params= { slug: "tree-house" }
  // 所以，const { slug: requestedSlug } = await params= { slug: "tree-house" };
  // “约掉”slug，最后得到requestedSlug = "tree-house"。
  // 意思是：取出原来的 slug的值，但是在本地把它改叫 requestedSlug的值。
  const { slug: requestedSlug } = await params;

  // ⑤ find 逐件查找。主要做两件事：1. 找不到作品时显示 404；2. 找到作品后，把标题和简介显示出来
  // candidate 表示这一次正在检查的候选作品。
  // 比较作品自己的 slug 和网址请求的代号；相同就把整件作品记为 project1。
  const project1 = projects.find((candidate) => candidate.slug === requestedSlug);

  // 如果没有找到对应作品，就停止显示此页并返回 404。
  // notFound() 是 Next.js 提供的工具，作用是：停止显示当前页面，返回 404 页面。
  if (!project1) notFound();

  // ⑥ return 返回浏览器要显示的内容；花括号把找到的作品资料放进页面。
  // <main> 是 HTML 标签，表示页面的主要内容区域。
  // className="p-4"是 Tailwind CSS 样式：
  // p = padding，内边距
  // 4 = 预设大小
  // p-4 是四周留白；text-2xl 是较大字号；font-bold 是加粗。
  // <p> 表示一段普通文字。
  return (
    <main className="p-4">
      <h1 className="text-2xl font-bold">{project1.title}</h1>
      <p>{project1.description}</p>
    </main>
  );
}
