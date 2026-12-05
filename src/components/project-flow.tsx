"use client";
import { useState } from "react";
type Entry = [string, number, number, string, string, string];
type Diagram = { nodes: Entry[]; links: [string,string][] };
const diagrams: Record<string,Diagram> = {
  "my-cheongyak": {
    nodes:[
      ["client",200,0,"사용자 화면","공고·답변 입력","웹 화면에서 공고를 고르고 비회원 답변을 입력합니다."],
      ["api",200,115,"Spring Boot","요청과 권한 확인","서버는 요청을 받아 기능별 코드로 전달합니다."],
      ["housing",0,245,"공고 조회","housing","수집한 공고와 주택형·공급·일정을 조회합니다."],
      ["guest",200,245,"비회원 입력","member.guest","임시 답변을 보관하고 브라우저 소유 및 7일 만료를 확인합니다."],
      ["eligibility",400,245,"자격 분석","eligibility","검증된 규칙과 최신 공고·답변을 연결합니다. 전체 결과는 추가 확인 필요입니다."],
      ["source",0,365,"청약홈","공식 공고 수집","수집 기능이 외부 자료를 검증한 뒤 공고 영역에 저장을 요청합니다."],
      ["db",200,365,"PostgreSQL","공고·임시 답변 저장","공간 검색용 PostGIS는 후속 범위입니다."]
    ],links:[["client","api"],["api","housing"],["api","guest"],["api","eligibility"],["housing","db"],["guest","db"],["source","housing"],["eligibility","guest"],["eligibility","housing"]]
  },
  nemo:{
    nodes:[
      ["client",220,0,"Client","사용자 화면","사진을 확인하고 관리하는 사용자 화면입니다."],
      ["api",220,115,"Spring Boot API","요청 처리","사용자 요청과 사진 관련 비즈니스 로직을 담당합니다."],
      ["jpa",0,245,"JPA","데이터 접근","자바 객체를 저장소 데이터에 연결합니다."],
      ["s3",220,245,"AWS S3","객체 저장소","사진 파일 저장에 사용합니다."],
      ["qr",440,245,"외부 QR API","외부 연동","사진 수집에 필요한 외부 연동을 나타낸 개념도입니다."],
      ["db",0,365,"PostgreSQL","관계형 데이터 저장","데이터 조회와 저장을 담당합니다."]
    ],links:[["client","api"],["api","jpa"],["api","s3"],["api","qr"],["jpa","db"]]
  },
  aimong:{
    nodes:[
      ["client",200,0,"학습 Client","학습 화면","사용자가 학습 활동을 진행하는 화면입니다."],
      ["api",200,120,"Spring Boot","학습 요청 처리","학습과 문제 관련 서버 기능을 처리합니다."],
      ["mission",0,245,"문제은행·학습 미션","학습 기능","문제와 학습 미션을 담당하는 영역입니다."],
      ["firebase",400,245,"Firebase","연동 검토","세부 제품 및 실제 연동 경계는 확인 예정입니다."]
    ],links:[["client","api"],["api","mission"],["api","firebase"]]
  },
  replynoti:{
    nodes:[
      ["chat",200,0,"ChatGPT Windows 앱","대화 화면","로컬 앱의 답변 상태를 확인합니다."],
      ["ui",200,115,"UI Automation","상태 읽기","Windows UI의 접근성 정보를 통해 상태를 읽습니다."],
      ["rust",200,230,"Rust 상태 머신","완료·중복 확인","답변 완료 여부와 중복 알림을 판단합니다."],
      ["settings",0,345,"Tauri 설정 UI","사용자 설정","알림과 표시 관련 사용자 설정을 관리합니다."],
      ["policy",400,345,"스마트 알림 정책","알림 여부 결정","앱 포커스와 알림 정책에 따라 알림을 결정합니다."],
      ["toast",400,460,"Windows Toast","알림 전달","Windows 알림을 표시합니다."]
    ],links:[["chat","ui"],["ui","rust"],["rust","policy"],["settings","policy"],["policy","toast"]]
  }
};
const rows:Record<string,{ids?:string[];label?:string;chain?:boolean}[]> = {
 "my-cheongyak":[{ids:["client"]},{label:"요청 전달"},{ids:["api"]},{label:"담당 기능으로 전달"},{ids:["housing","guest","eligibility"]},{label:"공고 수집·저장 및 조회"},{ids:["source","db"]}],
 nemo:[{ids:["client"]},{label:"요청 전달"},{ids:["api"]},{label:"데이터 접근과 외부 연동"},{ids:["jpa","s3","qr"]},{label:"JPA에서 데이터 저장·조회"},{ids:["db"]}],
 aimong:[{ids:["client"]},{label:"학습 요청"},{ids:["api"]},{label:"학습 기능 및 연동"},{ids:["mission","firebase"]}],
 replynoti:[{ids:["chat","ui","rust"],chain:true},{label:"설정과 상태를 비교"},{ids:["settings","policy"]},{label:"알림 조건 충족 시"},{ids:["toast"]}]
};
export default function ProjectFlow({slug}:{slug:string}){
 const graph=diagrams[slug]||diagrams.nemo;
 const [active,setActive]=useState(graph.nodes[0][0]);
 const detail=graph.nodes.find(n=>n[0]===active)||graph.nodes[0];
 const groups=rows[slug]||rows.nemo;
 return <figure className="project-flow" aria-label="클릭해서 읽는 시스템 개념도">
  <div className="fixed-diagram-body">
   {groups.map((g,i)=>g.label?<div className="fixed-diagram-arrow" key={i}><span aria-hidden="true">↓</span><small>{g.label}</small></div>:
    <div className={"fixed-diagram-row"+(g.chain?" chain":"")} key={i} data-count={g.ids!.length} style={{gridTemplateColumns:g.chain?undefined:"repeat("+g.ids!.length+",minmax(0,1fr))"}}>
     {g.ids!.map((id,j)=>{const n=graph.nodes.find(n=>n[0]===id)!;return <div className="fixed-diagram-cell" key={id}>{g.chain&&j>0&&<span className="fixed-chain-arrow" aria-hidden="true">→</span>}<button type="button" className="fixed-diagram-node" data-fixed-node={id} aria-pressed={active===id} onClick={()=>setActive(id)}><strong>{n[3]}</strong><small>{n[4]}</small></button></div>})}
    </div>)}
  </div>
  <figcaption aria-live="polite"><strong>{detail[3]}</strong><p>{detail[5]}</p><span className="small muted">상자를 누르면 자세한 설명이 나옵니다. · 설계 기반 개념도</span></figcaption>
 </figure>;
}
