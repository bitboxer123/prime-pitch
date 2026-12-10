import Image from 'next/image';
import classes from './BrandLogo.module.css';

export type BrandLogoProps = {
  first: string;
  second: string;
  logoSrc: string;
  size?: number;
};

export function BrandLogo({ first, second, logoSrc, size = 30 }: BrandLogoProps) {
  return (
    <span className={classes.logo}>
      <Image src={logoSrc} width={size} height={size} alt="" className={classes.mark} priority unoptimized />
      <span className={classes.name}>
        {first}
        <span className={classes.accent}>{second}</span>
      </span>
    </span>
  );
}
