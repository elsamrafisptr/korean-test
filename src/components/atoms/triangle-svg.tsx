export default function TriangleSVG({
  width = 100,
  height = 100,
  color = 'blue',
  direction = 'up',
  className,
}: {
  width: number;
  height: number;
  color: string;
  direction: string;
  className?: string;
}) {
  let points;
  switch (direction) {
    case 'up':
      points = `${width / 2},0 0,${height} ${width},${height}`;
      break;
    case 'right':
      points = `0,0 0,${height} ${width},${height / 2}`;
      break;
    case 'down':
      points = `0,0 ${width},0 ${width / 2},${height}`;
      break;
    case 'left':
      points = `${width},0 ${width},${height} 0,${height / 2}`;
      break;
    default:
      points = `${width / 2},0 0,${height} ${width},${height}`;
  }

  return (
    <svg width={width} height={height} className={className}>
      <polygon points={points} fill={color} />
    </svg>
  );
}
