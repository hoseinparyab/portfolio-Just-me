import styles from "./CodeWindow.module.css";

interface CodeWindowProps {
  className?: string;
}

/**
 * Decorative code editor window used as the hero backdrop — replaces the
 * dotted rainbow with a playful "programming" motif: a tilted `portfolio.tsx`
 * window floating behind the monogram, with syntax-highlighted lines and a
 * blinking caret.
 */
export function CodeWindow({ className = "" }: CodeWindowProps) {
  return (
    <div className={`${styles.scene} ${className}`.trim()} aria-hidden="true">
      <figure className={styles.window}>
        <div className={styles.bar}>
          <span className={`${styles.dot} ${styles.dotRed}`} />
          <span className={`${styles.dot} ${styles.dotAmber}`} />
          <span className={`${styles.dot} ${styles.dotGreen}`} />
          <span className={styles.file}>portfolio.tsx</span>
          <span className={styles.badge}>TS</span>
        </div>

        <div className={styles.body}>
          <ol className={styles.code}>
            <li>
              <span>
                <span className={styles.kw}>const</span>{" "}
                <span className={styles.name}>hosein</span>{" "}
                <span className={styles.punc}>=</span>{" "}
                <span className={styles.punc}>{"{"}</span>
              </span>
            </li>
            <li>
              <span>
                {"  "}
                <span className={styles.prop}>role</span>
                <span className={styles.punc}>:</span>{" "}
                <span className={styles.str}>&quot;UI/UX designer&quot;</span>
                <span className={styles.punc}>,</span>
                <span className={styles.caret} />
              </span>
            </li>
            <li>
              <span>
                {"  "}
                <span className={styles.prop}>stack</span>
                <span className={styles.punc}>:</span>{" "}
                <span className={styles.punc}>[</span>
                <span className={styles.str}>&quot;React&quot;</span>
                <span className={styles.punc}>,</span>{" "}
                <span className={styles.str}>&quot;Next.js&quot;</span>
                <span className={styles.punc}>,</span>{" "}
                <span className={styles.str}>&quot;CSS&quot;</span>
                <span className={styles.punc}>],</span>
              </span>
            </li>
            <li>
              <span>
                {"  "}
                <span className={styles.prop}>focus</span>
                <span className={styles.punc}>:</span>{" "}
                <span className={styles.str}>&quot;bilingual RTL&quot;</span>
                <span className={styles.punc}>,</span>
              </span>
            </li>
            <li>
              <span>
                {"  "}
                <span className={styles.prop}>available</span>
                <span className={styles.punc}>:</span>{" "}
                <span className={styles.kw}>true</span>
                <span className={styles.punc}>,</span>
              </span>
            </li>
            <li>
              <span className={styles.punc}>{"};"}</span>
            </li>
            <li>
              <span>&nbsp;</span>
            </li>
            <li>
              <span>
                <span className={styles.comment}>// design → code → ship</span>
              </span>
            </li>
            <li>
              <span>
                <span className={styles.kw}>const</span>{" "}
                <span className={styles.fn}>build</span>{" "}
                <span className={styles.punc}>=</span>{" "}
                <span className={styles.punc}>(</span>
                <span className={styles.nameAlt}>idea</span>
                <span className={styles.punc}>)</span>{" "}
                <span className={styles.punc}>=&gt;</span>{" "}
                <span className={styles.fn}>ship</span>
                <span className={styles.punc}>(</span>
                <span className={styles.fn}>design</span>
                <span className={styles.punc}>(</span>
                <span className={styles.nameAlt}>idea</span>
                <span className={styles.punc}>));</span>
              </span>
            </li>
          </ol>
        </div>

        <div className={styles.status}>
          <span>TypeScript</span>
          <span>UTF-8</span>
          <span className={styles.statusLine}>Ln 9, Col 39</span>
        </div>
      </figure>
    </div>
  );
}
