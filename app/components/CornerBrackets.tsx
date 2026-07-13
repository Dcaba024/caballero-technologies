export default function CornerBrackets() {
  const shared = 'absolute h-3 w-3 border-sky-300/0 transition-all duration-300 ease-snap group-hover:border-sky-300/80';

  return (
    <span aria-hidden="true">
      <span className={`${shared} left-2 top-2 border-l border-t`} />
      <span className={`${shared} right-2 top-2 border-r border-t`} />
      <span className={`${shared} bottom-2 left-2 border-b border-l`} />
      <span className={`${shared} bottom-2 right-2 border-b border-r`} />
    </span>
  );
}
