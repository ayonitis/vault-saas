import Image from "next/image";

const assets = {
  default: { file: "vault-logo.svg", width: 248, height: 64 },
  light: { file: "vault-logo-light.svg", width: 248, height: 64 },
  symbol: { file: "vault-symbol.svg", width: 48, height: 48 },
} as const;

type VaultLogoProps = {
  variant?: keyof typeof assets;
  className?: string;
  decorative?: boolean;
};

export function VaultLogo({
  variant = "default",
  className,
  decorative = false,
}: VaultLogoProps) {
  const { file, width, height } = assets[variant];

  return (
    <Image
      src={`/brand/${file}`}
      width={width}
      height={height}
      alt={decorative ? "" : "Vault"}
      className={className}
      unoptimized
    />
  );
}
