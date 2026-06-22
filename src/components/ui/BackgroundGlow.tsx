export default function BackgroundGlow() {
  return (
    <>
      <div
        className="
        fixed
        top-20
        left-10
        w-96
        h-96
        rounded-full
        bg-blue-200/30
        blur-3xl
        -z-10
        "
      />

      <div
        className="
        fixed
        bottom-20
        right-10
        w-96
        h-96
        rounded-full
        bg-violet-200/30
        blur-3xl
        -z-10
        "
      />
    </>
  );
}