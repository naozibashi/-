'use client';

export default function Error2({
  error,
  reset,
}: {
  error: unknown;
  reset: () => void;
}) {
  const message =
    error instanceof Error ? error.message : '发生了未知错误';

  return (
    <div className="text-center py-10">
      <h1 className="text-2xl">出错了</h1>
      <p className="mt-4">{message}</p>
      <button
        onClick={reset}
        className="mt-4 px-4 py-2 bg-blue-500 text-white rounded"
      >
        重试
      </button>
    </div>
  );
}
