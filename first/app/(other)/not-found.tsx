import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="text-center py-10">
      <h1 className="text-4xl font-bold">404</h1>
      <p className="text-xl mt-4">抱歉，找不到这个页面</p>
      <p className="mt-6">
        <Link href="/">返回首页</Link>
      </p>
    </div>
  );
}