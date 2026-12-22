import Link from "next/link";
import Image from "next/image";
export default function AboutPage() {
    return (
     <div>
        <h1>关于我们</h1>
        <Image src='/globe.svg' alt='地球图标' width={48} height={48}/>
        <p>这是一个简单的Next.js示例页面。</p>
     
      <h1>欢迎来到我的网站</h1>
      <nav>
        <Link href="/">首页</Link>
        <Link href="/about">关于</Link>
      </nav>
    </div>
 );
}
