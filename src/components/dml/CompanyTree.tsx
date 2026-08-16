import Link from "next/link";
import type { CompanyNode } from "@/types/dml";
import styles from "@/components/dml/dml.module.css";

const relationLabel: Record<CompanyNode["relation"], string> = {
  parent: "Grup induk",
  subsidiary: "Anak usaha",
  affiliate: "Afiliasi",
  "business-unit": "Lini bisnis",
  platform: "Platform digital",
};

export function CompanyTreeList({ nodes }: { nodes: CompanyNode[] }) {
  return (
    <ul className={styles.treeList} aria-label="Silsilah perusahaan PT Dutabahari Menara Line">
      {nodes.map((node) => {
        const content = (
          <>
            <p className={styles.treeName} data-focus={node.id === "dml"}>
              {node.displayName}
            </p>
            {node.description && <p className={styles.treeDesc}>{node.description}</p>}
          </>
        );
        return (
          <li className={styles.treeItem} key={node.id}>
            <span className={styles.treeRelation}>{relationLabel[node.relation]}</span>
            <div>
              {node.href ? (
                node.href.startsWith("http") ? (
                  <a href={node.href} target="_blank" rel="noopener noreferrer">{content}</a>
                ) : (
                  <Link href={node.href}>{content}</Link>
                )
              ) : (
                content
              )}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
