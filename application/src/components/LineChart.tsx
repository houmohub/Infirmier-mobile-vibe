import React from 'react';
import Svg, { Circle, Line, Polyline, Rect, Text as SvgText } from 'react-native-svg';
import { useTheme } from '@/theme/ThemeContext';

type Point = { valeur: number; label: string };

export function LineChart({
  points,
  couleur,
  min,
  max,
  unite,
  zoneCible,
}: {
  points: Point[];
  couleur: string;
  min: number;
  max: number;
  unite: string;
  zoneCible?: [number, number];
}) {
  const { colors } = useTheme();
  const largeur = 300;
  const hauteur = 120;
  const marge = 26;
  const usable = largeur - marge * 2;
  const toX = (i: number) => (points.length <= 1 ? largeur / 2 : marge + (i / (points.length - 1)) * usable);
  const toY = (v: number) => hauteur - 18 - ((v - min) / (max - min)) * (hauteur - 40);
  const poly = points.map((p, i) => `${toX(i).toFixed(1)},${toY(p.valeur).toFixed(1)}`).join(' ');

  if (points.length === 0) return null;

  return (
    <Svg width="100%" height={hauteur} viewBox={`0 0 ${largeur} ${hauteur}`}>
      {zoneCible ? (
        <Rect
          x={marge}
          y={toY(zoneCible[1])}
          width={usable}
          height={Math.max(2, toY(zoneCible[0]) - toY(zoneCible[1]))}
          fill={colors.successSoft}
        />
      ) : null}
      {[0.25, 0.5, 0.75].map((f) => (
        <Line key={f} x1={marge} x2={largeur - marge} y1={hauteur - 18 - f * (hauteur - 40)} y2={hauteur - 18 - f * (hauteur - 40)} stroke={colors.border} strokeWidth={1} />
      ))}
      {zoneCible ? (
        <>
          <Line x1={marge} x2={largeur - marge} y1={toY(zoneCible[1])} y2={toY(zoneCible[1])} stroke={colors.success} strokeDasharray="4 3" strokeWidth={1.5} />
          <Line x1={marge} x2={largeur - marge} y1={toY(zoneCible[0])} y2={toY(zoneCible[0])} stroke={colors.warning} strokeDasharray="4 3" strokeWidth={1.5} />
        </>
      ) : null}
      <Polyline points={poly} fill="none" stroke={couleur} strokeWidth={2.5} strokeLinejoin="round" />
      {points.map((p, i) => (
        <Circle key={i} cx={toX(i)} cy={toY(p.valeur)} r={3.5} fill={couleur} />
      ))}
      <SvgText x={marge} y={12} fontSize={9} fill={colors.text3}>{`${max} ${unite}`}</SvgText>
      <SvgText x={marge} y={hauteur - 4} fontSize={9} fill={colors.text3}>{`${min} ${unite}`}</SvgText>
      <SvgText x={largeur - marge} y={12} fontSize={9} textAnchor="end" fontWeight="700" fill={couleur}>
        {`${points[points.length - 1].valeur} ${unite}`}
      </SvgText>
    </Svg>
  );
}
