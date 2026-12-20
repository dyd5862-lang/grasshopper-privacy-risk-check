import Link from 'next/link';
import styles from './safeguards.module.css';
export function ToolSwitcher({active}:{active:'risk'|'safeguards'|'ai-hacking'|'emergency'}) {
 return <><div className={`${styles.header} no-print`}><Link href="/">← 공통 첫 화면으로</Link></div><nav className={`${styles.switcher} no-print`} aria-label="점검도구 선택">
  <Link href="/safeguards" aria-current={active==='safeguards'?'page':undefined}><span>개인정보 안전성 확보조치 자가 점검 도구<small>메뚜기가 만든 · 적용대상 확인 · 조문별 보호조치</small></span></Link>
  <Link href="/emergency" aria-current={active==='emergency'?'page':undefined}><span>공공부문 긴급점검 도구<small>우선조치 필요사항 · 5개 분야 20개 항목</small></span></Link>
 </nav></>;
}
