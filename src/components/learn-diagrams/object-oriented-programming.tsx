import { Database, Wrench } from "lucide-react";
import { Card, Diagram, Grid, Lines } from "./parts";

export function ObjectOrientedProgramming01() {
  return (
    <Diagram>
      <Grid cols={2}>
        <Card
          rule
          left
          title={
            <span className="ld-folder-name">
              <Database className="ld-icon" size={18} aria-hidden="true" />
              MusicPlayerData
            </span>
          }
        >
          <div className="ld-muted">데이터만 보관</div>
          <Lines bold box items={["volume", "isOn"]} />
        </Card>
        <Card
          rule
          left
          title={
            <span className="ld-folder-name">
              <Wrench className="ld-icon" size={18} aria-hidden="true" />
              MusicPlayerMain3
            </span>
          }
        >
          <div className="ld-muted">기능을 따로 관리</div>
          <Lines
            bold
            box
            items={[
              "on(), off()",
              "volumeUp()",
              "volumeDown()",
              "showStatus()",
            ]}
          />
        </Card>
      </Grid>
    </Diagram>
  );
}
