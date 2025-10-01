declare module 'react-native-svg' {
  import * as React from 'react';
  export interface SvgProps {
    width?: number | string;
    height?: number | string;
    viewBox?: string;
    children?: React.ReactNode;
  }
  export default function Svg(props: SvgProps): React.ReactElement | null;
  export const Circle: React.ComponentType<any>;
  export const Rect: React.ComponentType<any>;
  export const Path: React.ComponentType<any>;
}
