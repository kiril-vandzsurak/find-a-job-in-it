import type { ReactNode } from "react";
import styles from "./Tag.module.scss";

interface TagProps {
  children: ReactNode;
  active?: boolean;
  onClick?: () => void;
}

export const Tag = ({ children, active = false, onClick }: TagProps) => {
  return (
    <span
      className={`${styles.tag} ${active ? styles.active : ""}`}
      onClick={onClick}
    >
      {children}
    </span>
  );
};
