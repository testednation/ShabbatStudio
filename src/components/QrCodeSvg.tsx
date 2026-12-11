import { useMemo } from 'react';
import QRCode from 'qrcode';

interface QrCodeSvgProps {
  value: string;
  size?: number;
  fgColor?: string;
  bgColor?: string;
  className?: string;
  label?: string;
}

/**
 * Pure React SVG QR code component (zero dangerouslySetInnerHTML).
 * Renders crisp vector modules ideal for A5 & folded booklet print/PDF export.
 */
export function QrCodeSvg({
  value,
  size = 128,
  fgColor = '#1C1917',
  bgColor = '#FFFFFF',
  className = '',
  label
}: QrCodeSvgProps) {
  const matrix = useMemo(() => {
    try {
      const qr = QRCode.create(value || 'https://zemirot.archive', {
        errorCorrectionLevel: 'M'
      });
      const count = qr.modules.size;
      const cells: { x: number; y: number }[] = [];
      for (let r = 0; r < count; r++) {
        for (let c = 0; c < count; c++) {
          if (qr.modules.get(r, c)) {
            cells.push({ x: c, y: r });
          }
        }
      }
      return { count, cells };
    } catch {
      return { count: 21, cells: [] };
    }
  }, [value]);

  const pad = 2;
  const viewSize = matrix.count + pad * 2;

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${viewSize} ${viewSize}`}
      role="img"
      aria-label={label ?? `QR code linking to ${value}`}
      className={className}
      shapeRendering="crispEdges"
    >
      <rect width={viewSize} height={viewSize} fill={bgColor} />
      {matrix.cells.map((cell) => (
        <rect
          key={`${cell.x}-${cell.y}`}
          x={cell.x + pad}
          y={cell.y + pad}
          width={1}
          height={1}
          fill={fgColor}
        />
      ))}
    </svg>
  );
}
