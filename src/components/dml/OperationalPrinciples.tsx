"use client";

import { useState } from "react";
import { PlusIcon, MinusIcon } from "@/components/icons";
import { operationalPrinciples } from "@/content/dml-content";
import styles from "@/components/dml/dml.module.css";

export function OperationalPrinciples() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className={styles.accordion}>
      {operationalPrinciples.map((item, index) => {
        const open = openIndex === index;
        const panelId = `operational-principle-${index}`;
        return (
          <div className={styles.accordionItem} key={item.title}>
            <h3 style={{ margin: 0 }}>
              <button
                type="button"
                className={styles.accordionButton}
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => setOpenIndex(open ? null : index)}
              >
                {item.title}
                {open ? (
                  <MinusIcon className={styles.accordionIcon} />
                ) : (
                  <PlusIcon className={styles.accordionIcon} />
                )}
              </button>
            </h3>
            {open && (
              <div id={panelId} className={styles.accordionPanel}>
                {item.description}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
