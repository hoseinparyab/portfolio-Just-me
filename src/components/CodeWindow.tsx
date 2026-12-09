import styles from "./CodeWindow.module.css";

interface CodeWindowProps {
  className?: string;
}

/**
 * Decorative code editor window used as the hero backdrop — a tilted
 * `routes.php` window floating behind the monogram, with syntax-highlighted
 * Laravel/PHP lines and a blinking caret.
 */
export function CodeWindow({ className = "" }: CodeWindowProps) {
  return (
    <div className={`${styles.scene} ${className}`.trim()} aria-hidden="true">
      <figure className={styles.window}>
        <div className={styles.bar}>
          <span className={`${styles.dot} ${styles.dotRed}`} />
          <span className={`${styles.dot} ${styles.dotAmber}`} />
          <span className={`${styles.dot} ${styles.dotGreen}`} />
          <span className={styles.file}>routes.php</span>
          <span className={styles.badge}>PHP</span>
        </div>

        <div className={styles.body}>
          <ol className={styles.code}>
            <li>
              <span className={styles.kw}>{"<?php"}</span>
            </li>
            <li>
              <span>&nbsp;</span>
            </li>
            <li>
              <span>
                <span className={styles.kw}>return</span>{" "}
                <span className={styles.punc}>[</span>
              </span>
            </li>
            <li>
              <span>
                {"  "}
                <span className={styles.prop}>{"'role'"}</span>{" "}
                <span className={styles.punc}>{"=>"}</span>{" "}
                <span className={styles.str}>{"'back-end developer'"}</span>
                <span className={styles.punc}>,</span>
                <span className={styles.caret} />
              </span>
            </li>
            <li>
              <span>
                {"  "}
                <span className={styles.prop}>{"'stack'"}</span>{" "}
                <span className={styles.punc}>{"=>"}</span>{" "}
                <span className={styles.punc}>[</span>
                <span className={styles.str}>{"'PHP'"}</span>
                <span className={styles.punc}>,</span>{" "}
                <span className={styles.str}>{"'Laravel'"}</span>
                <span className={styles.punc}>,</span>{" "}
                <span className={styles.str}>{"'MySQL'"}</span>
                <span className={styles.punc}>],</span>
              </span>
            </li>
            <li>
              <span>
                {"  "}
                <span className={styles.prop}>{"'experience'"}</span>{" "}
                <span className={styles.punc}>{"=>"}</span>{" "}
                <span className={styles.str}>{"'6 years'"}</span>
                <span className={styles.punc}>,</span>
              </span>
            </li>
            <li>
              <span>
                {"  "}
                <span className={styles.prop}>{"'available'"}</span>{" "}
                <span className={styles.punc}>{"=>"}</span>{" "}
                <span className={styles.kw}>true</span>
                <span className={styles.punc}>,</span>
              </span>
            </li>
            <li>
              <span className={styles.punc}>];</span>
            </li>
            <li>
              <span>&nbsp;</span>
            </li>
            <li>
              <span>
                <span className={styles.comment}>
                  {"// clean code → secure → ship"}
                </span>
              </span>
            </li>
            <li>
              <span>
                <span className={styles.fn}>Route</span>
                <span className={styles.punc}>::</span>
                <span className={styles.name}>get</span>
                <span className={styles.punc}>(</span>
                <span className={styles.str}>{"'"}</span>
                <span className={styles.str}>{"/"}</span>
                <span className={styles.str}>{"'"}</span>
                <span className={styles.punc}>{", fn () =>"}</span>{" "}
                <span className={styles.fn}>Ship</span>
                <span className={styles.punc}>::</span>
                <span className={styles.name}>now</span>
                <span className={styles.punc}>());</span>
              </span>
            </li>
          </ol>
        </div>

        <div className={styles.status}>
          <span>PHP · Laravel</span>
          <span>UTF-8</span>
          <span className={styles.statusLine}>Ln 7, Col 31</span>
        </div>
      </figure>
    </div>
  );
}
