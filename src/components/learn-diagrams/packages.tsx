import type { CSSProperties } from "react";
import { Code2, Folder, FolderOpen } from "lucide-react";
import { Card, Diagram, Grid } from "./parts";

const packages = [
  {
    name: "user",
    files: ["User.java", "UserManager.java", "UserHistory.java"],
  },
  {
    name: "product",
    files: ["Product.java", "ProductCatalog.java", "ProductImage.java"],
  },
  {
    name: "order",
    files: ["Order.java", "OrderService.java", "OrderHistory.java"],
  },
  { name: "payment", files: ["Payment.java", "PaymentHistory.java"] },
];

export function Packages01() {
  return (
    <Diagram
      title={
        <span className="ld-folder-name">
          <FolderOpen className="ld-icon" size={20} aria-hidden="true" />
          쇼핑몰 프로젝트
        </span>
      }
    >
      <Grid cols={2}>
        {packages.map((pkg) => (
          <Card
            key={pkg.name}
            left
            title={
              <span className="ld-folder-name">
                <Folder className="ld-icon" size={18} aria-hidden="true" />
                {pkg.name}
              </span>
            }
          >
            <div className="ld-files">
              {pkg.files.map((file) => (
                <div key={file} className="ld-file">
                  <Code2 className="ld-icon" size={15} aria-hidden="true" />
                  {file}
                </div>
              ))}
            </div>
          </Card>
        ))}
      </Grid>
    </Diagram>
  );
}

export function Packages02() {
  const rows = [
    { name: "com", desc: "최상위 도메인(TLD)", depth: 0, open: true },
    { name: "google", desc: "조직 이름", depth: 1, open: true },
    { name: "user", desc: "회원 기능", depth: 2, open: false },
  ];
  return (
    <Diagram>
      <div className="ld-tree">
        {rows.map((row) => {
          const Icon = row.open ? FolderOpen : Folder;
          return (
            <div
              key={row.name}
              className="ld-tree-row"
              style={{ "--depth": row.depth } as CSSProperties}
            >
              <Icon className="ld-icon" size={18} aria-hidden="true" />
              <span>
                <strong>{row.name}</strong>{" "}
                <span className="ld-muted">{row.desc}</span>
              </span>
            </div>
          );
        })}
      </div>
    </Diagram>
  );
}
