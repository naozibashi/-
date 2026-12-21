import Link from "next/link";
export default function AboutPage() {
    return (
     <div>
        <h1>关于我们</h1>
        <p>这是一个简单的Next.js示例页面。</p>
     
      <h1>欢迎来到我的网站</h1>
      <nav>
        <Link href="/">首页</Link>
        <Link href="/about">关于</Link>
      </nav>
    </div>
 );
}
