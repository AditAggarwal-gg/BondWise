declare module 'lucide-react' {
  import * as React from 'react';

  export interface LucideProps extends React.SVGProps<SVGSVGElement> {
    size?: string | number;
  }

  export type Icon = React.FC<LucideProps>;

  export const TrendingUp: Icon;
  export const Brain: Icon;
  export const Lightbulb: Icon;
  export const Target: Icon;
  export const Sparkles: Icon;
}
