'use client';
import {ResultFiles} from '../../components/privacy/ResultFiles';
import {readJson} from '../../lib/privacy/validation';
import {PrivacyPanel} from '../../components/privacy/PrivacyPanel';
import {usePrivateAssessment} from '../../components/privacy/usePrivateAssessment';
import Image from 'next/image';
import Link from 'next/link';
import {ToolSwitcher} from '../../components/safeguards/ToolSwitcher';
import {BrandMark} from '../../components/privacy-risk/Icons';
import s from '../../components/safeguards/safeguards.module.css';
import {guide} from './guide';

const labels=['기관명 또는 별칭','시스템명 또는 별칭','점검일','메일 발송 또는 문서 생산·교부','문서 게시 또는 정보공개'];
const fields=['점검 결과','확인 근거 또는 제외 사유','보완계획·임시조치','담당 부서','조치 기한'];
const choices=['미응답','양호','일부 미흡','미조치','확인 필요','해당 없음'];
const scope=['확인 필요','기능 있음','기능 없음'];
const blank=()=>['','','',scope[0],scope[0],...guide.items.flatMap(()=>[choices[0],'','','',''])];
const offset=(id:number)=>id*5;
function validate(input:unknown):string[]{
 if(!Array.isArray(input)||input.length!==blank().length||input.some(v=>typeof v!=='string'||v.length>500)) throw Error();
 if(!scope.includes(input[3])||!scope.includes(input[4])||guide.items.some(({id})=>!choices.includes(input[offset(id)]))) throw Error();
 return input;
}
const initial=()=>({values:blank(),step:0,group:guide.names[0]});
function parse(text:string){
 const {values,step,group}=JSON.parse(text);
 if(![0,1,2].includes(step)||!guide.names.includes(group)) throw Error();
 return {values:validate(values),step:Number(step),group:String(group)};
}
export default function Emergency(){
 const privacy=usePrivateAssessment('emergency',initial,parse);
 const {state:{values,step,group},update}=privacy;
 const move=(step:number,name=group)=>{
  update(old=>({...old,step,group:name}));
  window.scrollTo(0,0);
 };
 function change(i:number,value:string){
  update(old=>{
   const next=old.values.slice();
   next[i]=value;
   if(i===3||i===4)next[offset(i+16)]=choices[0];
   return {...old,values:next};
  });
 }
 const rows=guide.items.map(q=>{
  const i=offset(q.id), condition=q.id>=19?values[q.id-16]:scope[1];
  const excluded=condition===scope[2],pending=condition===scope[0];
  const status=excluded?'해당 없음':pending?'적용 확인 필요':values[i];
  const reason=excluded?'해당 기능 없음':values[i+1];
  const done=!!(excluded||(!pending&&status!==choices[0]&&(status!=='해당 없음'||reason.trim())));
  return {...q,i,excluded,pending,status,reason,done};
 });
 const count=rows.filter(r=>r.done).length;
 const tasks=rows.filter(r=>!r.done||!['양호','해당 없음'].includes(r.status));
 const summary='응답·제외 '+count+'/20 · 양호 '+rows.filter(r=>r.status==='양호').length+' · 해당 없음 '+rows.filter(r=>r.status==='해당 없음'&&r.done).length+' · 보완 또는 확인 필요 '+tasks.length;
 function field(i:number,label:string,options?:string[],date=false){
  const props={value:values[i],onChange:(e:{target:{value:string}})=>change(i,e.target.value)};
  return <label className={s.field} key={i}>{label}
   {options?<select {...props}>{options.map(o=><option key={o}>{o}</option>)}</select>:i>=5&&[1,2].includes(i%5)?<textarea maxLength={500} {...props}/>:<input type={date?'date':'text'} maxLength={500} {...props}/>}
  </label>;
 }
 const shared={
  title:'공공부문 긴급점검 도구',
  summary:[summary],
  results:rows.map(r=>({
   id:String(r.id),question:r.title.replace(/^\d+\.\s*/, ''),
   answer:!r.done&&r.status==='해당 없음'?'제외 사유 누락':r.status
  }))
 };
 function restore(raw:string){
  const file=readJson(raw,350000);
  if(file.kind!==undefined&&(file.kind!=='backup'||file.version!==1)) throw Error();
  const next=parse(JSON.stringify({step:file.step??0,group:file.group??guide.names[0],values:file.emergencyV1}));
  return ()=>{
   const applied=update(next);
   if(applied)window.scrollTo(0,0);
   return applied;
  };
 }
 const index=guide.names.indexOf(group);
 return <main className={s.shell}>
 <ToolSwitcher active="emergency"/>
 <header className={s.header}><Link href="/"><BrandMark/>메뚜기 프로젝트</Link></header>
 <div className={s.content}>
 <div className={s.title}><div><h1><small>메뚜기가 만든</small>공공부문 긴급점검 도구</h1>
 <p>「공공부문 우선조치 필요사항 세부 점검 안내」 기반 · 5개 분야 20개 항목</p></div>
 <Image className={s.mascot} src="/images/grasshopper-hero.webp" alt="" width={110} height={110}/></div>
 <div className={s.noPrint}>
 <p className={s.note}><b>이 도구에는 실제 개인정보를 입력하지 마십시오.</b> 접속 주소, 계정, 키·토큰 값, 원본 증적은 기록하지 마세요. 응답은 서버로 전송되지 않으며 브라우저 저장을 선택하지 않으면 새로고침할 때 사라집니다. 저장 파일은 암호화되지 않으므로 내부에서 안전하게 관리하세요.</p>
 <PrivacyPanel controls={privacy}/>
 {!privacy.view.ready?<p>기기에 저장한 점검을 확인하고 있습니다…</p>:<>
 <nav className={s.steps} aria-label="긴급점검 단계">{['01 대상 확인','02 분야별 점검','03 결과보고서'].map((label,n)=><button key={label} aria-current={step===n?'step':undefined} onClick={()=>move(n)}>{label}</button>)}</nav>
 {step===0&&<section className={s.panel}><h2>기본정보 및 적용대상 확인</h2>
 <p>모든 시스템의 현황을 파악한 뒤 인터넷에서 접근 가능한 서비스부터 시스템별로 점검하세요. 다른 시스템은 결과를 저장하고 초기화한 뒤 시작하세요.</p>
 <div className={s.grid}>{labels.map((l,i)=>field(i,l,i>2?scope:undefined,i===2))}</div>
 <p className={s.note}>19번과 20번은 각 기능이 없으면 자동 제외됩니다. 기능 선택을 바꾸면 해당 판정을 다시 확인하세요. 나머지 항목은 시스템 특성에 따라 제외 사유를 기록하세요.</p>
 <details className={s.fact}><summary>점검 범위와 보고 절차 안내</summary>{guide.intro.map(t=><p key={t}>• {t}</p>)}</details>
 <button className={s.button} onClick={()=>move(1)}>분야별 점검으로 이동</button></section>}
 {step===1&&<>
 <p role="status">{summary}</p><progress max={20} value={count} aria-label="점검 진행률"/>
 <div className={s.workbench}><aside className={s.sidebar}>{guide.names.map(name=>{
 const list=rows.filter(r=>r.group===name);
 return <button key={name} aria-current={group===name} onClick={()=>move(1,name)}>{name}<small>{list.filter(r=>r.done).length} / {list.length}</small></button>
 })}</aside><section><h2>{group}</h2>
 {rows.filter(r=>r.group===group).map(r=><article className={s.item} key={r.id}><h3>{r.title}</h3>
 {r.excluded||r.pending?<button className={s.secondary} onClick={()=>move(0)}>{r.status} · 기능 설정으로 이동</button>:<>
 {r.lines.map((line,k)=><p key={k} className={/^\d+-/.test(line)?s.note:undefined}>{line}</p>)}
 {r.refs&&<details className={s.fact}><summary>확인 시 참고 자료</summary><p style={{whiteSpace:'pre-line'}}>{r.refs}</p></details>}
 <div className={s.grid}>{fields.map((l,k)=>field(r.i+k,l,k===0?choices:undefined,k===4))}</div>
 {r.status==='해당 없음'&&!r.done&&<p className={s.warning}>제외 사유를 입력하세요.</p>}
 </>}</article>)}
 <div className={s.actions}><button className={s.secondary} onClick={()=>index?move(1,guide.names[index-1]):move(0)}>이전</button>
 <button className={s.button} onClick={()=>index===4?move(2):move(1,guide.names[index+1])}>{index===4?'결과보고서 보기':'다음 분야'}</button></div>
 </section></div></>}
 </>}
 </div>
 <section className={step===2?s.panel:s.printOnly} style={{overflowWrap:'anywhere'}}>
 <h2>긴급점검 결과보고서</h2>
 {labels.map((l,i)=><p key={l}>{l} · {values[i]||'미기재'}</p>)}
 <p className={s.note}>{summary}</p>
 <p>점검 및 조치 결과를 긴급 대응 체계 팀장에게 보고하고 남은 취약점에 대한 보완계획을 마련하세요.</p>
 <h3>우선 확인할 항목</h3>
 {tasks.length===0?'없음':tasks.map(r=><p key={r.id}>{r.title} · {r.done?r.status:r.status==='해당 없음'?'제외 사유 누락':r.status}</p>)}
 <h3>전체 점검 내역</h3>
 {rows.map(r=><article key={r.id} className={s.task} style={{whiteSpace:'pre-wrap'}}><b>{r.title} · {r.status}</b>
 <p>근거·사유 · {r.reason||'미기재'}</p>
 {!r.excluded&&<p>보완계획 · {values[r.i+2]||'—'} / 담당 · {values[r.i+3]||'—'} / 기한 · {values[r.i+4]||'—'}</p>}
 <div className={s.noPrint}><button className={s.secondary} onClick={()=>move(r.pending||r.excluded?0:1,r.group)}>다시 확인</button></div>
 </article>)}
 </section>
 {privacy.view.ready&&<div className={`${s.actions} ${s.noPrint}`}>
  <ResultFiles shared={shared} maxBytes={350000} restore={restore}
   backup={()=>({kind:'backup',version:1,emergencyV1:values,step,group})}/>
  <button className={s.secondary} onClick={()=>{
   if(confirm('현재 입력과 이 도구의 브라우저 저장본을 모두 지울까요?')){
    void privacy.remove(true);window.scrollTo(0,0);
   }
  }}>점검 초기화</button>
  {step!==2&&<button className={s.button} onClick={()=>move(2)}>현재 결과 확인</button>}
 </div>}
 <footer className={`${s.footer} ${s.noPrint}`}>개인이 제작한 비공식 참고 도구입니다. 점검 결과는 법 위반 여부를 확정하지 않습니다.</footer>
 </div></main>
}
