import { useState } from "react";
import { Button, PaneDivider, useWorkspaceLayout } from "@ghoul/ui";

export function WorkspaceExample() {
  const [width, setWidth] = useState(172);
  const [details, setDetails] = useState(true);
  const { ref, nav, side, detailOnly } = useWorkspaceLayout({
    mainMin: 280,
    gap: 0,
    navigation: { min: 140, width, pinned: true },
    detail: details ? { min: 200, width: 212 } : undefined,
  });
  return (
    <main>
      <div className="heading">
        <div>
          <h1>Workspace</h1>
          <p>
            Resize the window, or drag the divider. The draft stays in place
            when a pane folds.
          </p>
        </div>
      </div>
      <div className="example-frame" ref={ref}>
        {nav && (
          <aside style={{ width: nav.width }}>
            Projects
            <PaneDivider
              label="Projects width"
              side="left"
              size={nav}
              onResize={setWidth}
              onReset={() => setWidth(172)}
            />
          </aside>
        )}
        <section hidden={detailOnly}>
          <Button variant="quiet" onClick={() => setDetails(!details)}>
            {details ? "Close details" : "Show details"}
          </Button>
          <textarea aria-label="Draft" placeholder="Try writing a draft…" />
        </section>
        {details && (
          <aside style={{ width: side?.width ?? "100%" }}>
            Details
            <Button variant="quiet" onClick={() => setDetails(false)}>
              {detailOnly ? "Back to draft" : "Close"}
            </Button>
          </aside>
        )}
      </div>
    </main>
  );
}
