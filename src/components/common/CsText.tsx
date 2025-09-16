import { Text } from "react-native";

type CsTextProps = {
  children: React.ReactNode;
  className?: string;
};

export function CsText({ children, className = '' }: CsTextProps) {
  return <Text className={`font-raleway font-bold ${className}`}>{children}</Text>;
}
