export interface GraficaSensorProps {
  datos: { timestamp: Date; valor: number }[];
  sensor: string;
}