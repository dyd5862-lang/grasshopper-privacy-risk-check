import { decisionSource20260710 } from "./verified-decision-cases-2026-11-01";
import { PUBLIC_DECISION_COLLECTED_AT, formatVerifiedDate } from "../lib/privacy-risk/dates";

export type PublicDecision = {
  decisionNo: string;
  organization: string;
  url: string;
  agendaUrl: string;
  linkType?: "pdf" | "agenda";
};

export const publicDecisionCollectedAt = formatVerifiedDate(PUBLIC_DECISION_COLLECTED_AT);

export const publicDecisionsByCase: Record<string, PublicDecision[]> = {
  "dec12-454": [{"decisionNo":"제2026-222-454호","organization":"국립공주대학교","url":"https://pipc.go.kr/np/default/agenda.do?fromDt=&idxId=2026-0959&insttDivCdNm=&insttNms=&isPre=&mCode=E030010000&mrtlCd=&op=view&page=&processCdNm=&schStr=&toDt=","agendaUrl":"https://pipc.go.kr/np/default/agenda.do?fromDt=&idxId=2026-0959&insttDivCdNm=&insttNms=&isPre=&mCode=E030010000&mrtlCd=&op=view&page=&processCdNm=&schStr=&toDt=","linkType":"agenda"}],
  "dec12-460": [{"decisionNo":"제2026-223-460호","organization":"동작구청","url":"https://pipc.go.kr/np/default/agenda.do?fromDt=&idxId=2026-0959&insttDivCdNm=&insttNms=&isPre=&mCode=E030010000&mrtlCd=&op=view&page=&processCdNm=&schStr=&toDt=","agendaUrl":"https://pipc.go.kr/np/default/agenda.do?fromDt=&idxId=2026-0959&insttDivCdNm=&insttNms=&isPre=&mCode=E030010000&mrtlCd=&op=view&page=&processCdNm=&schStr=&toDt=","linkType":"agenda"}],
  "dec12-461": [{"decisionNo":"제2026-223-461호","organization":"강남구청","url":"https://pipc.go.kr/np/default/agenda.do?fromDt=&idxId=2026-0959&insttDivCdNm=&insttNms=&isPre=&mCode=E030010000&mrtlCd=&op=view&page=&processCdNm=&schStr=&toDt=","agendaUrl":"https://pipc.go.kr/np/default/agenda.do?fromDt=&idxId=2026-0959&insttDivCdNm=&insttNms=&isPre=&mCode=E030010000&mrtlCd=&op=view&page=&processCdNm=&schStr=&toDt=","linkType":"agenda"}],
  "dec12-462": [{"decisionNo":"제2026-223-462호","organization":"구리시청","url":"https://pipc.go.kr/np/default/agenda.do?fromDt=&idxId=2026-0959&insttDivCdNm=&insttNms=&isPre=&mCode=E030010000&mrtlCd=&op=view&page=&processCdNm=&schStr=&toDt=","agendaUrl":"https://pipc.go.kr/np/default/agenda.do?fromDt=&idxId=2026-0959&insttDivCdNm=&insttNms=&isPre=&mCode=E030010000&mrtlCd=&op=view&page=&processCdNm=&schStr=&toDt=","linkType":"agenda"}],
  "dec12-463": [{"decisionNo":"제2026-223-463호","organization":"서울수서경찰서","url":"https://pipc.go.kr/np/default/agenda.do?fromDt=&idxId=2026-0959&insttDivCdNm=&insttNms=&isPre=&mCode=E030010000&mrtlCd=&op=view&page=&processCdNm=&schStr=&toDt=","agendaUrl":"https://pipc.go.kr/np/default/agenda.do?fromDt=&idxId=2026-0959&insttDivCdNm=&insttNms=&isPre=&mCode=E030010000&mrtlCd=&op=view&page=&processCdNm=&schStr=&toDt=","linkType":"agenda"}],
  "dec12-472": [{"decisionNo":"제2026-223-472호","organization":"한양대구리병원","url":"https://pipc.go.kr/np/default/agenda.do?fromDt=&idxId=2026-0939&insttDivCdNm=&insttNms=&isPre=&mCode=E030010000&mrtlCd=&op=view&page=&processCdNm=&schStr=&toDt=","agendaUrl":"https://pipc.go.kr/np/default/agenda.do?fromDt=&idxId=2026-0939&insttDivCdNm=&insttNms=&isPre=&mCode=E030010000&mrtlCd=&op=view&page=&processCdNm=&schStr=&toDt=","linkType":"agenda"}],
  "dec12-473": [{"decisionNo":"제2026-223-473호","organization":"이대서울병원","url":"https://pipc.go.kr/np/default/agenda.do?fromDt=&idxId=2026-0939&insttDivCdNm=&insttNms=&isPre=&mCode=E030010000&mrtlCd=&op=view&page=&processCdNm=&schStr=&toDt=","agendaUrl":"https://pipc.go.kr/np/default/agenda.do?fromDt=&idxId=2026-0939&insttDivCdNm=&insttNms=&isPre=&mCode=E030010000&mrtlCd=&op=view&page=&processCdNm=&schStr=&toDt=","linkType":"agenda"}],
  "dec12-account-0": [{"decisionNo":"계정 찾기 개선권고 (삼성전자 · 법령정보센터 11267)","organization":"삼성전자","url":"https://pipc.go.kr/np/default/agenda.do?fromDt=&idxId=2026-0939&insttDivCdNm=&insttNms=&isPre=&mCode=E030010000&mrtlCd=&op=view&page=&processCdNm=&schStr=&toDt=","agendaUrl":"https://pipc.go.kr/np/default/agenda.do?fromDt=&idxId=2026-0939&insttDivCdNm=&insttNms=&isPre=&mCode=E030010000&mrtlCd=&op=view&page=&processCdNm=&schStr=&toDt=","linkType":"agenda"}],
  "dec12-account-1": [{"decisionNo":"계정 찾기 개선권고 (엘지전자 · 법령정보센터 11261)","organization":"엘지전자","url":"https://pipc.go.kr/np/default/agenda.do?fromDt=&idxId=2026-0939&insttDivCdNm=&insttNms=&isPre=&mCode=E030010000&mrtlCd=&op=view&page=&processCdNm=&schStr=&toDt=","agendaUrl":"https://pipc.go.kr/np/default/agenda.do?fromDt=&idxId=2026-0939&insttDivCdNm=&insttNms=&isPre=&mCode=E030010000&mrtlCd=&op=view&page=&processCdNm=&schStr=&toDt=","linkType":"agenda"}],
  "dec12-477": [{"decisionNo":"제2026-223-477호","organization":"아시아나항공","url":"https://pipc.go.kr/np/default/agenda.do?fromDt=&idxId=2026-0961&insttDivCdNm=&insttNms=&isPre=&mCode=E030010000&mrtlCd=&op=view&page=&processCdNm=&schStr=&toDt=","agendaUrl":"https://pipc.go.kr/np/default/agenda.do?fromDt=&idxId=2026-0961&insttDivCdNm=&insttNms=&isPre=&mCode=E030010000&mrtlCd=&op=view&page=&processCdNm=&schStr=&toDt=","linkType":"agenda"}],
  "public-222-453": [{ decisionNo: "제2026-222-453호", organization: "(재)경기도평생교육진흥원", url: "https://pipc.go.kr/np/cmm/fms/FileDown.do?atchFileId=CYLFILE_000000021515&fileSn=1&fileExtsn=pdf&cnvCnt=2", agendaUrl: "https://www.pipc.go.kr/np/default/agenda.do?op=view&mCode=E030010000&idxId=2026-0916", linkType: "pdf" }],
  "public-222-455": [{ decisionNo: "제2026-222-455호", organization: "동신대학교", url: "https://pipc.go.kr/np/cmm/fms/FileDown.do?atchFileId=CYLFILE_000000021515&fileSn=2&fileExtsn=pdf&cnvCnt=2", agendaUrl: "https://www.pipc.go.kr/np/default/agenda.do?op=view&mCode=E030010000&idxId=2026-0916", linkType: "pdf" }],
  "anchor-222-459": [{ decisionNo: "제2026-222-459호", organization: "㈜앵커노드", url: "https://www.pipc.go.kr/np/default/agenda.do?op=view&mCode=E030010000&idxId=2026-0896", agendaUrl: "https://www.pipc.go.kr/np/default/agenda.do?op=view&mCode=E030010000&idxId=2026-0896", linkType: "agenda" }],
  "jenertec-2026-217-390": [{ decisionNo: "제2026-217-390호", organization: "㈜제이에너텍", url: decisionSource20260710, agendaUrl: decisionSource20260710, linkType: "agenda" }],
  "sbridge-2026-217-391": [{ decisionNo: "제2026-217-391호", organization: "㈜에스브릿지", url: decisionSource20260710, agendaUrl: decisionSource20260710, linkType: "agenda" }],
  "historic-2020-01": [
    { decisionNo: "제2020-008-011호", organization: "엘지유플러스 등 4개사", url: "https://www.pipc.go.kr/np/default/agenda.do?idxId=2021-0038&op=view", agendaUrl: "https://www.pipc.go.kr/np/default/agenda.do?idxId=2021-0038&op=view", linkType: "agenda" },
  ],
  "historic-2022-02": [
    { decisionNo: "제2022-004-013호", organization: "㈜트리플콤마(골드스푼)", url: "https://www.pipc.go.kr/np/default/agenda.do?idxId=2022-0079&op=view", agendaUrl: "https://www.pipc.go.kr/np/default/agenda.do?idxId=2022-0079&op=view", linkType: "agenda" },
  ],
  "historic-2022-08": [
    { decisionNo: "제2022-011-066호", organization: "수원시·국토교통부", url: "https://www.pipc.go.kr/np/default/agenda.do?idxId=2022-0268&op=view", agendaUrl: "https://www.pipc.go.kr/np/default/agenda.do?idxId=2022-0268&op=view", linkType: "agenda" },
  ],
  "historic-2023-17": [
    { decisionNo: "제2023-013-169호", organization: "공공기관 개인정보보호 법규 위반 사건", url: "https://www.pipc.go.kr/np/default/agenda.do?idxId=2023-0397&op=view", agendaUrl: "https://www.pipc.go.kr/np/default/agenda.do?idxId=2023-0397&op=view", linkType: "agenda" },
    { decisionNo: "제2023-013-170호", organization: "공공기관 개인정보보호 법규 위반 사건", url: "https://www.pipc.go.kr/np/default/agenda.do?idxId=2023-0397&op=view", agendaUrl: "https://www.pipc.go.kr/np/default/agenda.do?idxId=2023-0397&op=view", linkType: "agenda" },
    { decisionNo: "제2023-013-171호", organization: "공공기관 개인정보보호 법규 위반 사건", url: "https://www.pipc.go.kr/np/default/agenda.do?idxId=2023-0397&op=view", agendaUrl: "https://www.pipc.go.kr/np/default/agenda.do?idxId=2023-0397&op=view", linkType: "agenda" },
    { decisionNo: "제2023-013-172호", organization: "공공기관 개인정보보호 법규 위반 사건", url: "https://www.pipc.go.kr/np/default/agenda.do?idxId=2023-0397&op=view", agendaUrl: "https://www.pipc.go.kr/np/default/agenda.do?idxId=2023-0397&op=view", linkType: "agenda" },
    { decisionNo: "제2023-013-173호", organization: "공공기관 개인정보보호 법규 위반 사건", url: "https://www.pipc.go.kr/np/default/agenda.do?idxId=2023-0397&op=view", agendaUrl: "https://www.pipc.go.kr/np/default/agenda.do?idxId=2023-0397&op=view", linkType: "agenda" },
    { decisionNo: "제2023-013-174호", organization: "공공기관 개인정보보호 법규 위반 사건", url: "https://www.pipc.go.kr/np/default/agenda.do?idxId=2023-0397&op=view", agendaUrl: "https://www.pipc.go.kr/np/default/agenda.do?idxId=2023-0397&op=view", linkType: "agenda" },
    { decisionNo: "제2023-013-175호", organization: "공공기관 개인정보보호 법규 위반 사건", url: "https://www.pipc.go.kr/np/default/agenda.do?idxId=2023-0397&op=view", agendaUrl: "https://www.pipc.go.kr/np/default/agenda.do?idxId=2023-0397&op=view", linkType: "agenda" },
    { decisionNo: "제2023-013-176호", organization: "공공기관 개인정보보호 법규 위반 사건", url: "https://www.pipc.go.kr/np/default/agenda.do?idxId=2023-0397&op=view", agendaUrl: "https://www.pipc.go.kr/np/default/agenda.do?idxId=2023-0397&op=view", linkType: "agenda" },
    { decisionNo: "제2023-013-177호", organization: "공공기관 개인정보보호 법규 위반 사건", url: "https://www.pipc.go.kr/np/default/agenda.do?idxId=2023-0397&op=view", agendaUrl: "https://www.pipc.go.kr/np/default/agenda.do?idxId=2023-0397&op=view", linkType: "agenda" },
    { decisionNo: "제2023-013-178호", organization: "공공기관 개인정보보호 법규 위반 사건", url: "https://www.pipc.go.kr/np/default/agenda.do?idxId=2023-0397&op=view", agendaUrl: "https://www.pipc.go.kr/np/default/agenda.do?idxId=2023-0397&op=view", linkType: "agenda" },
    { decisionNo: "제2023-013-179호", organization: "공공기관 개인정보보호 법규 위반 사건", url: "https://www.pipc.go.kr/np/default/agenda.do?idxId=2023-0397&op=view", agendaUrl: "https://www.pipc.go.kr/np/default/agenda.do?idxId=2023-0397&op=view", linkType: "agenda" },
    { decisionNo: "제2023-013-180호", organization: "공공기관 개인정보보호 법규 위반 사건", url: "https://www.pipc.go.kr/np/default/agenda.do?idxId=2023-0397&op=view", agendaUrl: "https://www.pipc.go.kr/np/default/agenda.do?idxId=2023-0397&op=view", linkType: "agenda" },
    { decisionNo: "제2023-013-181호", organization: "공공기관 개인정보보호 법규 위반 사건", url: "https://www.pipc.go.kr/np/default/agenda.do?idxId=2023-0397&op=view", agendaUrl: "https://www.pipc.go.kr/np/default/agenda.do?idxId=2023-0397&op=view", linkType: "agenda" },
    { decisionNo: "제2023-013-182호", organization: "공공기관 개인정보보호 법규 위반 사건", url: "https://www.pipc.go.kr/np/default/agenda.do?idxId=2023-0397&op=view", agendaUrl: "https://www.pipc.go.kr/np/default/agenda.do?idxId=2023-0397&op=view", linkType: "agenda" },
  ],
  "boram-sangjo-2026": [
    { decisionNo: "제2026-009-057호", organization: "보람상조개발㈜", url: "https://www.pipc.go.kr/np/default/agenda.do?op=view&mCode=E030010000&idxId=2026-0352", agendaUrl: "https://www.pipc.go.kr/np/default/agenda.do?op=view&mCode=E030010000&idxId=2026-0352", linkType: "agenda" },
    { decisionNo: "제2026-009-058호", organization: "보람상조리더스㈜", url: "https://www.pipc.go.kr/np/default/agenda.do?op=view&mCode=E030010000&idxId=2026-0352", agendaUrl: "https://www.pipc.go.kr/np/default/agenda.do?op=view&mCode=E030010000&idxId=2026-0352", linkType: "agenda" },
    { decisionNo: "제2026-009-059호", organization: "보람상조라이프㈜", url: "https://www.pipc.go.kr/np/default/agenda.do?op=view&mCode=E030010000&idxId=2026-0352", agendaUrl: "https://www.pipc.go.kr/np/default/agenda.do?op=view&mCode=E030010000&idxId=2026-0352", linkType: "agenda" },
    { decisionNo: "제2026-009-060호", organization: "보람상조피플㈜", url: "https://www.pipc.go.kr/np/default/agenda.do?op=view&mCode=E030010000&idxId=2026-0352", agendaUrl: "https://www.pipc.go.kr/np/default/agenda.do?op=view&mCode=E030010000&idxId=2026-0352", linkType: "agenda" },
    { decisionNo: "제2026-009-061호", organization: "보람상조애니콜㈜", url: "https://www.pipc.go.kr/np/default/agenda.do?op=view&mCode=E030010000&idxId=2026-0352", agendaUrl: "https://www.pipc.go.kr/np/default/agenda.do?op=view&mCode=E030010000&idxId=2026-0352", linkType: "agenda" },
    { decisionNo: "제2026-009-062호", organization: "보람상조실로암㈜", url: "https://www.pipc.go.kr/np/default/agenda.do?op=view&mCode=E030010000&idxId=2026-0352", agendaUrl: "https://www.pipc.go.kr/np/default/agenda.do?op=view&mCode=E030010000&idxId=2026-0352", linkType: "agenda" },
    { decisionNo: "제2026-009-063호", organization: "보람상조플러스㈜", url: "https://www.pipc.go.kr/np/default/agenda.do?op=view&mCode=E030010000&idxId=2026-0352", agendaUrl: "https://www.pipc.go.kr/np/default/agenda.do?op=view&mCode=E030010000&idxId=2026-0352", linkType: "agenda" },
  ],
  "christies-2026": [
    { decisionNo: "제2026-006-051호", organization: "Christie's, Inc.", url: "https://www.pipc.go.kr/np/default/agenda.do?op=view&mCode=E030010000&idxId=2026-0245", agendaUrl: "https://www.pipc.go.kr/np/default/agenda.do?op=view&mCode=E030010000&idxId=2026-0245", linkType: "agenda" },
  ],
  "lotte-card-2026": [
    { decisionNo: "제2026-004-023호", organization: "롯데카드㈜", url: "https://www.pipc.go.kr/np/cmm/fms/FileDown.do?atchFileId=CYLFILE_000000020056&fileSn=1&fileExtsn=pdf&cnvCnt=1", agendaUrl: "https://www.pipc.go.kr/np/default/agenda.do?op=view&mCode=E030010000&idxId=2026-0175" },
  ],
  "ks-duo-geumneung-2026": [
    { decisionNo: "제2026-006-050호", organization: "㈜케이에스한국고용정보", url: "https://www.pipc.go.kr/np/cmm/fms/FileDown.do?atchFileId=CYLFILE_000000020431&fileSn=2&fileExtsn=pdf&cnvCnt=1", agendaUrl: "https://www.pipc.go.kr/np/default/agenda.do?op=view&mCode=E030010000&idxId=2026-0294" },
    { decisionNo: "제2026-007-052호", organization: "듀오정보㈜", url: "https://www.pipc.go.kr/np/cmm/fms/FileDown.do?atchFileId=CYLFILE_000000020381&fileSn=1&fileExtsn=pdf&cnvCnt=2", agendaUrl: "https://www.pipc.go.kr/np/default/agenda.do?op=view&mCode=E030010000&idxId=2026-0295" },
    { decisionNo: "제2026-007-053호", organization: "(재)금릉공원묘원", url: "https://www.pipc.go.kr/np/cmm/fms/FileDown.do?atchFileId=CYLFILE_000000020381&fileSn=2&fileExtsn=pdf&cnvCnt=2", agendaUrl: "https://www.pipc.go.kr/np/default/agenda.do?op=view&mCode=E030010000&idxId=2026-0295" },
  ],
  "geps-gangbuk-2026": [
    { decisionNo: "제2025-026-305호", organization: "공무원연금공단", url: "https://www.pipc.go.kr/np/cmm/fms/FileDown.do?atchFileId=CYLFILE_000000019719&fileSn=1&fileExtsn=pdf&cnvCnt=2", agendaUrl: "https://www.pipc.go.kr/np/default/agenda.do?op=view&mCode=E030010000&idxId=2026-0204" },
    { decisionNo: "제2026-005-025호", organization: "강북구청", url: "https://www.pipc.go.kr/np/cmm/fms/FileDown.do?atchFileId=CYLFILE_000000019719&fileSn=2&fileExtsn=pdf&cnvCnt=2", agendaUrl: "https://www.pipc.go.kr/np/default/agenda.do?op=view&mCode=E030010000&idxId=2026-0204" },
  ],
  "nrf-jams-2026": [
    { decisionNo: "제2026-002-003호", organization: "한국연구재단", url: "https://www.pipc.go.kr/np/cmm/fms/FileDown.do?atchFileId=CYLFILE_000000019360&fileSn=1&fileExtsn=pdf&cnvCnt=1", agendaUrl: "https://www.pipc.go.kr/np/default/agenda.do?op=view&mCode=E030010000&idxId=2026-0070" },
  ],
  "skt-2025": [
    { decisionNo: "제2025-018-243호", organization: "에스케이텔레콤㈜", url: "https://www.pipc.go.kr/np/cmm/fms/FileDown.do?atchFileId=CYLFILE_000000018756&fileSn=1&fileExtsn=pdf&cnvCnt=1", agendaUrl: "https://www.pipc.go.kr/np/default/agenda.do?op=view&mCode=E030010000&idxId=2025-0687" },
  ],
  "blackyak-topic-2025": [
    { decisionNo: "제2025-015-229호", organization: "㈜비와이엔블랙야크", url: "https://www.pipc.go.kr/np/cmm/fms/FileDown.do?atchFileId=CYLFILE_000000018670&fileSn=1&fileExtsn=pdf&cnvCnt=2", agendaUrl: "https://www.pipc.go.kr/np/default/agenda.do?op=view&mCode=E030010000&idxId=2025-0578" },
    { decisionNo: "제2025-015-230호", organization: "㈜한국토픽교육센터", url: "https://www.pipc.go.kr/np/cmm/fms/FileDown.do?atchFileId=CYLFILE_000000018670&fileSn=2&fileExtsn=pdf&cnvCnt=2", agendaUrl: "https://www.pipc.go.kr/np/default/agenda.do?op=view&mCode=E030010000&idxId=2025-0578" },
  ],
  "online-services-2024": [
    { decisionNo: "제2024-014-195호", organization: "한화호텔앤드리조트㈜", url: "https://www.pipc.go.kr/np/cmm/fms/FileDown.do?atchFileId=CYLFILE_000000016747&fileSn=1&fileExtsn=pdf&cnvCnt=4", agendaUrl: "https://www.pipc.go.kr/np/default/agenda.do?op=view&mCode=E030010000&idxId=2024-0847" },
    { decisionNo: "제2024-014-196호", organization: "㈜띵스플로우", url: "https://www.pipc.go.kr/np/cmm/fms/FileDown.do?atchFileId=CYLFILE_000000016747&fileSn=3&fileExtsn=pdf&cnvCnt=4", agendaUrl: "https://www.pipc.go.kr/np/default/agenda.do?op=view&mCode=E030010000&idxId=2024-0847" },
    { decisionNo: "제2024-014-197호", organization: "현대자동차㈜ (마케팅)", url: "https://www.pipc.go.kr/np/cmm/fms/FileDown.do?atchFileId=CYLFILE_000000016747&fileSn=4&fileExtsn=pdf&cnvCnt=4", agendaUrl: "https://www.pipc.go.kr/np/default/agenda.do?op=view&mCode=E030010000&idxId=2024-0847" },
    { decisionNo: "제2024-014-198호", organization: "현대자동차㈜ (고객지원 앱)", url: "https://www.pipc.go.kr/np/cmm/fms/FileDown.do?atchFileId=CYLFILE_000000016747&fileSn=2&fileExtsn=pdf&cnvCnt=4", agendaUrl: "https://www.pipc.go.kr/np/default/agenda.do?op=view&mCode=E030010000&idxId=2024-0847" },
  ],
  "government24-sharednuri-misotech-2026": [
    { decisionNo: "제2026-010-066호", organization: "행정안전부 (정부24)", url: "https://www.pipc.go.kr/np/cmm/fms/FileDown.do?atchFileId=CYLFILE_000000020557&fileSn=1&fileExtsn=pdf&cnvCnt=6", agendaUrl: "https://www.pipc.go.kr/np/default/agenda.do?op=view&mCode=E030010000&idxId=2026-0392" },
    { decisionNo: "제2026-010-067호", organization: "행정안전부 (공유누리)", url: "https://www.pipc.go.kr/np/cmm/fms/FileDown.do?atchFileId=CYLFILE_000000020557&fileSn=2&fileExtsn=pdf&cnvCnt=6", agendaUrl: "https://www.pipc.go.kr/np/default/agenda.do?op=view&mCode=E030010000&idxId=2026-0392" },
    { decisionNo: "제2026-010-068호", organization: "농촌진흥청", url: "https://www.pipc.go.kr/np/cmm/fms/FileDown.do?atchFileId=CYLFILE_000000020557&fileSn=3&fileExtsn=pdf&cnvCnt=6", agendaUrl: "https://www.pipc.go.kr/np/default/agenda.do?op=view&mCode=E030010000&idxId=2026-0392" },
    { decisionNo: "제2026-010-069호", organization: "국립농업과학원", url: "https://www.pipc.go.kr/np/cmm/fms/FileDown.do?atchFileId=CYLFILE_000000020557&fileSn=4&fileExtsn=pdf&cnvCnt=6", agendaUrl: "https://www.pipc.go.kr/np/default/agenda.do?op=view&mCode=E030010000&idxId=2026-0392" },
    { decisionNo: "제2026-010-070호", organization: "국립축산과학원", url: "https://www.pipc.go.kr/np/cmm/fms/FileDown.do?atchFileId=CYLFILE_000000020557&fileSn=5&fileExtsn=pdf&cnvCnt=6", agendaUrl: "https://www.pipc.go.kr/np/default/agenda.do?op=view&mCode=E030010000&idxId=2026-0392" },
    { decisionNo: "제2026-010-071호", organization: "㈜미소테크", url: "https://www.pipc.go.kr/np/cmm/fms/FileDown.do?atchFileId=CYLFILE_000000020557&fileSn=6&fileExtsn=pdf&cnvCnt=6", agendaUrl: "https://www.pipc.go.kr/np/default/agenda.do?op=view&mCode=E030010000&idxId=2026-0392" },
  ],
  "nhn-commerce-enamu-2026": [
    { decisionNo: "제2026-002-004호", organization: "엔에이치엔커머스㈜", url: "https://www.pipc.go.kr/np/cmm/fms/FileDown.do?atchFileId=CYLFILE_000000019666&fileSn=1&fileExtsn=pdf&cnvCnt=1", agendaUrl: "https://www.pipc.go.kr/np/default/agenda.do?op=view&mCode=E030010000&idxId=2026-0071" },
  ],
  "two-games-busan-finance-2025": [
    { decisionNo: "제2025-026-308호", organization: "2K Games, Inc.", url: "https://www.pipc.go.kr/np/cmm/fms/FileDown.do?atchFileId=CYLFILE_000000019244&fileSn=2&fileExtsn=pdf&cnvCnt=3", agendaUrl: "https://www.pipc.go.kr/np/default/agenda.do?op=view&mCode=E030010000&idxId=2025-0907" },
    { decisionNo: "제2025-026-307호", organization: "(사)부산국제금융진흥원", url: "https://www.pipc.go.kr/np/cmm/fms/FileDown.do?atchFileId=CYLFILE_000000019244&fileSn=3&fileExtsn=pdf&cnvCnt=3", agendaUrl: "https://www.pipc.go.kr/np/default/agenda.do?op=view&mCode=E030010000&idxId=2025-0907" },
  ],
  "national-aviation-museum-2025": [
    { decisionNo: "제2025-026-306호", organization: "국립항공박물관", url: "https://www.pipc.go.kr/np/cmm/fms/FileDown.do?atchFileId=CYLFILE_000000019244&fileSn=4&fileExtsn=pdf&cnvCnt=3", agendaUrl: "https://www.pipc.go.kr/np/default/agenda.do?op=view&mCode=E030010000&idxId=2025-0907" },
  ],
  "haas-vatech-2025": [
    { decisionNo: "제2025-024-299호", organization: "㈜하스", url: "https://www.pipc.go.kr/np/cmm/fms/FileDown.do?atchFileId=CYLFILE_000000019356&fileSn=1&fileExtsn=pdf&cnvCnt=2", agendaUrl: "https://www.pipc.go.kr/np/default/agenda.do?op=view&mCode=E030010000&idxId=2025-0865" },
    { decisionNo: "제2025-024-300호", organization: "㈜바텍엠시스", url: "https://www.pipc.go.kr/np/cmm/fms/FileDown.do?atchFileId=CYLFILE_000000019356&fileSn=2&fileExtsn=pdf&cnvCnt=2", agendaUrl: "https://www.pipc.go.kr/np/default/agenda.do?op=view&mCode=E030010000&idxId=2025-0865" },
  ],
  "logos-law-firm-2025": [
    { decisionNo: "제2025-023-296호", organization: "법무법인(유한) 로고스", url: "https://www.pipc.go.kr/np/cmm/fms/FileDown.do?atchFileId=CYLFILE_000000019669&fileSn=1&fileExtsn=pdf&cnvCnt=1", agendaUrl: "https://www.pipc.go.kr/np/default/agenda.do?op=view&mCode=E030010000&idxId=2025-0851" },
  ],
  "incruit-2025": [
    { decisionNo: "제2025-022-256호", organization: "인크루트㈜", url: "https://www.pipc.go.kr/np/cmm/fms/FileDown.do?atchFileId=CYLFILE_000000019431&fileSn=2&fileExtsn=pdf&cnvCnt=1", agendaUrl: "https://www.pipc.go.kr/np/default/agenda.do?op=view&mCode=E030010000&idxId=2025-0786" },
  ],
  "moncler-2025": [
    { decisionNo: "제2025-020-252호", organization: "Moncler S.p.A.", url: "https://www.pipc.go.kr/np/cmm/fms/FileDown.do?atchFileId=CYLFILE_000000018826&fileSn=1&fileExtsn=pdf&cnvCnt=1", agendaUrl: "https://www.pipc.go.kr/np/default/agenda.do?op=view&mCode=E030010000&idxId=2025-0715" },
  ],
  "kabs-telus-2025": [
    { decisionNo: "제2025-014-046호", organization: "(재)한국인정지원센터", url: "https://www.pipc.go.kr/np/cmm/fms/FileDown.do?atchFileId=CYLFILE_000000018450&fileSn=2&fileExtsn=pdf&cnvCnt=2", agendaUrl: "https://www.pipc.go.kr/np/default/agenda.do?op=view&mCode=E030010000&idxId=2025-0542" },
    { decisionNo: "제2025-014-047호", organization: "TELUS International AI, Ltd.", url: "https://www.pipc.go.kr/np/cmm/fms/FileDown.do?atchFileId=CYLFILE_000000018450&fileSn=1&fileExtsn=pdf&cnvCnt=2", agendaUrl: "https://www.pipc.go.kr/np/default/agenda.do?op=view&mCode=E030010000&idxId=2025-0542" },
  ],
  "merck-onplat-drplus-2025": [
    { decisionNo: "제2025-013-042호", organization: "머크㈜", url: "https://www.pipc.go.kr/np/cmm/fms/FileDown.do?atchFileId=CYLFILE_000000018669&fileSn=1&fileExtsn=pdf&cnvCnt=3", agendaUrl: "https://www.pipc.go.kr/np/default/agenda.do?op=view&mCode=E030010000&idxId=2025-0493" },
    { decisionNo: "제2025-013-043호", organization: "㈜온플랫", url: "https://www.pipc.go.kr/np/cmm/fms/FileDown.do?atchFileId=CYLFILE_000000018669&fileSn=2&fileExtsn=pdf&cnvCnt=3", agendaUrl: "https://www.pipc.go.kr/np/default/agenda.do?op=view&mCode=E030010000&idxId=2025-0493" },
    { decisionNo: "제2025-013-044호", organization: "㈜디알플러스", url: "https://www.pipc.go.kr/np/cmm/fms/FileDown.do?atchFileId=CYLFILE_000000018669&fileSn=3&fileExtsn=pdf&cnvCnt=3", agendaUrl: "https://www.pipc.go.kr/np/default/agenda.do?op=view&mCode=E030010000&idxId=2025-0493" },
  ],
  "civic-groups-pnl-2025": [
    { decisionNo: "제2025-011-032호", organization: "촛불승리전환행동", url: "https://www.pipc.go.kr/np/cmm/fms/FileDown.do?atchFileId=CYLFILE_000000018228&fileSn=1&fileExtsn=pdf&cnvCnt=3", agendaUrl: "https://www.pipc.go.kr/np/default/agenda.do?op=view&mCode=E030010000&idxId=2025-0422" },
    { decisionNo: "제2025-011-033호", organization: "대한민국바로세우기국민운동본부", url: "https://www.pipc.go.kr/np/cmm/fms/FileDown.do?atchFileId=CYLFILE_000000018228&fileSn=2&fileExtsn=pdf&cnvCnt=3", agendaUrl: "https://www.pipc.go.kr/np/default/agenda.do?op=view&mCode=E030010000&idxId=2025-0422" },
    { decisionNo: "제2025-011-034호", organization: "㈜더피엔엘", url: "https://www.pipc.go.kr/np/cmm/fms/FileDown.do?atchFileId=CYLFILE_000000018228&fileSn=3&fileExtsn=pdf&cnvCnt=3", agendaUrl: "https://www.pipc.go.kr/np/default/agenda.do?op=view&mCode=E030010000&idxId=2025-0422" },
  ],
  "classu-ktalpha-2025": [
    { decisionNo: "제2025-008-025호", organization: "㈜케이티알파", url: "https://www.pipc.go.kr/np/cmm/fms/FileDown.do?atchFileId=CYLFILE_000000019355&fileSn=2&fileExtsn=pdf&cnvCnt=2", agendaUrl: "https://www.pipc.go.kr/np/default/agenda.do?op=view&mCode=E030010000&idxId=2025-0272" },
  ],
  "modetour-2025": [
    { decisionNo: "제2025-006-018호", organization: "㈜모두투어네트워크", url: "https://www.pipc.go.kr/np/cmm/fms/FileDown.do?atchFileId=CYLFILE_000000018760&fileSn=1&fileExtsn=pdf&cnvCnt=1", agendaUrl: "https://www.pipc.go.kr/np/default/agenda.do?op=view&mCode=E030010000&idxId=2025-0185" },
  ],
  "skstoa-dhlottery-2025": [
    { decisionNo: "제2025-002-005호", organization: "㈜동행복권", url: "https://www.pipc.go.kr/np/cmm/fms/FileDown.do?atchFileId=CYLFILE_000000017548&fileSn=2&fileExtsn=pdf&cnvCnt=2", agendaUrl: "https://www.pipc.go.kr/np/default/agenda.do?op=view&mCode=E030010000&idxId=2025-0074" },
  ],
  "court-administration-2025": [
    { decisionNo: "제2025-001-001호", organization: "법원행정처", url: "https://www.pipc.go.kr/np/cmm/fms/FileDown.do?atchFileId=CYLFILE_000000017420&fileSn=1&fileExtsn=pdf&cnvCnt=1", agendaUrl: "https://www.pipc.go.kr/np/default/agenda.do?op=view&mCode=E030010000&idxId=2025-0040" },
  ],
  "sch-kys-universities-2024": [
    { decisionNo: "제2024-019-244호", organization: "순천향대학교", url: "https://www.pipc.go.kr/np/cmm/fms/FileDown.do?atchFileId=CYLFILE_000000017051&fileSn=1&fileExtsn=pdf&cnvCnt=2", agendaUrl: "https://www.pipc.go.kr/np/default/agenda.do?op=view&mCode=E030010000&idxId=2024-1123" },
    { decisionNo: "제2024-019-245호", organization: "경성대학교", url: "https://www.pipc.go.kr/np/cmm/fms/FileDown.do?atchFileId=CYLFILE_000000017051&fileSn=2&fileExtsn=pdf&cnvCnt=2", agendaUrl: "https://www.pipc.go.kr/np/default/agenda.do?op=view&mCode=E030010000&idxId=2024-1123" },
  ],
  "salary-rich-parkcha-2024": [
    { decisionNo: "제2024-018-241호", organization: "월급쟁이부자들㈜", url: "https://www.pipc.go.kr/np/cmm/fms/FileDown.do?atchFileId=CYLFILE_000000017150&fileSn=1&fileExtsn=pdf&cnvCnt=2", agendaUrl: "https://www.pipc.go.kr/np/default/agenda.do?op=view&mCode=E030010000&idxId=2024-1089" },
    { decisionNo: "제2024-018-242호", organization: "㈜박차컴퍼니", url: "https://www.pipc.go.kr/np/cmm/fms/FileDown.do?atchFileId=CYLFILE_000000017150&fileSn=2&fileExtsn=pdf&cnvCnt=2", agendaUrl: "https://www.pipc.go.kr/np/default/agenda.do?op=view&mCode=E030010000&idxId=2024-1089" },
  ],
  "neopharm-ilhak-2024": [
    { decisionNo: "제2024-017-239호", organization: "㈜네오팜", url: "https://www.pipc.go.kr/np/cmm/fms/FileDown.do?atchFileId=CYLFILE_000000017547&fileSn=5&fileExtsn=pdf&cnvCnt=2", agendaUrl: "https://www.pipc.go.kr/np/default/agenda.do?op=view&mCode=E030010000&idxId=2024-1034" },
    { decisionNo: "제2024-017-240호", organization: "㈜일학", url: "https://www.pipc.go.kr/np/cmm/fms/FileDown.do?atchFileId=CYLFILE_000000017547&fileSn=6&fileExtsn=pdf&cnvCnt=2", agendaUrl: "https://www.pipc.go.kr/np/default/agenda.do?op=view&mCode=E030010000&idxId=2024-1034" },
  ],
};
