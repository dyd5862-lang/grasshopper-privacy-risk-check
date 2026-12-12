// Reviewed mappings only. Case bodies and URLs remain in app/cases-data.ts and app/decision-data.ts.
export type CaseLink = { questionId: string; caseId: string; relevance: 'direct' | 'substantial' | 'reference'; reason: string; checkPoint: string };
export type CaseReview = { checkedAt: string; decisionDate: string; sourceLocator: string; lawNote: string; historicalNote: string };
export type DecisionReview = { listingStatus: 'confirmed' | 'unavailable'; identityStatus: 'filename-date' | 'unconfirmed'; bodyStatus: 'unavailable' | 'text-only'; pdfStatus: 'unavailable'; checkedAt: string; note: string };
export const caseReviews: Record<string, CaseReview> = {
  "ice-media-202612": {"checkedAt":"2026-12-12","decisionDate":"2026-12-09","sourceLocator":"보도자료 조사 결과","lawNote":"개인정보 보호법 제29조 관련","historicalNote":"현재 문항은 예방을 위한 참고 기준입니다. 사건 당시 위반이 인정된 범위는 원문을 확인하세요."},
  "dec12-454": {"checkedAt":"2026-12-12","decisionDate":"2026-11-25","sourceLocator":"국가법령정보센터 결정문 11253 · 주문 및 이유","lawNote":"개인정보 보호법 제29조 관련","historicalNote":"현재 문항은 예방을 위한 참고 기준입니다. 사건 당시 위반이 인정된 범위는 원문을 확인하세요."},
  "dec12-460": {"checkedAt":"2026-12-12","decisionDate":"2026-11-25","sourceLocator":"국가법령정보센터 결정문 11257 · 주문 및 이유","lawNote":"개인정보 보호법 제34조제1항·제3항 관련","historicalNote":"현재 문항은 예방을 위한 참고 기준입니다. 사건 당시 위반이 인정된 범위는 원문을 확인하세요."},
  "dec12-461": {"checkedAt":"2026-12-12","decisionDate":"2026-11-25","sourceLocator":"국가법령정보센터 결정문 11269 · 주문 및 이유","lawNote":"개인정보 보호법 제34조제1항 관련","historicalNote":"현재 문항은 예방을 위한 참고 기준입니다. 사건 당시 위반이 인정된 범위는 원문을 확인하세요."},
  "dec12-462": {"checkedAt":"2026-12-12","decisionDate":"2026-11-25","sourceLocator":"국가법령정보센터 결정문 11259 · 주문 및 이유","lawNote":"개인정보 보호법 제34조제3항 관련","historicalNote":"현재 문항은 예방을 위한 참고 기준입니다. 사건 당시 위반이 인정된 범위는 원문을 확인하세요."},
  "dec12-463": {"checkedAt":"2026-12-12","decisionDate":"2026-11-25","sourceLocator":"국가법령정보센터 결정문 11255 · 주문 및 이유","lawNote":"개인정보 보호법 제34조제1항·제3항 관련","historicalNote":"현재 문항은 예방을 위한 참고 기준입니다. 사건 당시 위반이 인정된 범위는 원문을 확인하세요."},
  "dec12-472": {"checkedAt":"2026-12-12","decisionDate":"2026-11-25","sourceLocator":"국가법령정보센터 결정문 11265 · 주문 및 이유","lawNote":"개인정보 보호법 제34조제1항·제3항 관련","historicalNote":"현재 문항은 예방을 위한 참고 기준입니다. 사건 당시 위반이 인정된 범위는 원문을 확인하세요."},
  "dec12-473": {"checkedAt":"2026-12-12","decisionDate":"2026-11-25","sourceLocator":"국가법령정보센터 결정문 11263 · 주문 및 이유","lawNote":"개인정보 보호법 제34조제3항 관련","historicalNote":"현재 문항은 예방을 위한 참고 기준입니다. 사건 당시 위반이 인정된 범위는 원문을 확인하세요."},
  "dec12-account-0": {"checkedAt":"2026-12-12","decisionDate":"2026-11-25","sourceLocator":"국가법령정보센터 결정문 11267 · 주문 및 이유","lawNote":"개인정보 보호법 제3조에 따른 원칙 관련 개선권고","historicalNote":"현재 문항은 예방을 위한 참고 기준입니다. 사건 당시 위반이 인정된 범위는 원문을 확인하세요."},
  "dec12-account-1": {"checkedAt":"2026-12-12","decisionDate":"2026-11-25","sourceLocator":"국가법령정보센터 결정문 11261 · 주문 및 이유","lawNote":"개인정보 보호법 제3조에 따른 원칙 관련 개선권고","historicalNote":"현재 문항은 예방을 위한 참고 기준입니다. 사건 당시 위반이 인정된 범위는 원문을 확인하세요."},
  "dec12-477": {"checkedAt":"2026-12-12","decisionDate":"2026-11-25","sourceLocator":"국가법령정보센터 결정문 11271 · 주문 및 이유","lawNote":"개인정보 보호법 제29조 관련","historicalNote":"현재 문항은 예방을 위한 참고 기준입니다. 사건 당시 위반이 인정된 범위는 원문을 확인하세요."},
  "jenertec-2026-217-390": { checkedAt: "2026-11-24", decisionDate: "2026-09-09", sourceLocator: "국가법령정보센터 ppc ID 10947: 주문·Ⅱ.3·Ⅲ.2·Ⅳ·Ⅴ (이미지 표 미확인)", lawNote: "당시 보호법 제29조·제34조, 2023-6호 제6조제1항·제7조제1항·제8조제1항. 현재 문항 대응과 당시 조문을 구분합니다.", historicalNote: "작성일 2026-09-18은 최초 공개일로 확정하지 않습니다. 의결서 텍스트만 확인했으며 이미지 표·PDF/HWP 원문 파일은 미확인입니다." },
  "sbridge-2026-217-391": { checkedAt: "2026-11-24", decisionDate: "2026-09-09", sourceLocator: "국가법령정보센터 ppc ID 10941: 주문·Ⅱ.3·Ⅲ.2·Ⅳ·Ⅴ (이미지 표 미확인)", lawNote: "구법 제29조·구 시행령 제48조의2, 2021-3호 기술적·관리적 보호조치 기준 제4조제5항·제9항·제5조제1항. 현행 기준 제6조와 사실관계를 대응합니다.", historicalNote: "2023년 8월 행위에 현재 고시를 소급하지 않습니다. 위원회 홈페이지 공표이며 사업자 공표명령은 아닙니다. 이미지 표·PDF/HWP 파일은 미확인입니다." },
  "daekyo-2026-10": {
    checkedAt: "2026-11-01", decisionDate: "2026-10-28",
    sourceLocator: "HTML 본문의 대교 조사 결과·처분 문단(첨부 본문 미확인)",
    lawNote: "안전조치 의무 위반을 보도자료로 확인. 세부 처분 조문·고시 버전은 미확인.",
    historicalNote: "현행 문항과 사실관계를 대응하며 당시 조문 동일성을 확정하지 않습니다. 보도자료의 의결일 날짜와 요일 표기에 불일치가 있어 날짜만 기록합니다.",
  },
  "younghoon-medical-2026-10": {
    checkedAt: "2026-11-01", decisionDate: "2026-10-28",
    sourceLocator: "HTML 본문의 영훈의료재단 조사 결과·처분 문단(첨부 본문 미확인)",
    lawNote: "안전조치 의무 위반을 보도자료로 확인. 세부 처분 조문·고시 버전은 미확인.",
    historicalNote: "현행 문항과 사실관계를 대응하며 당시 조문 동일성을 확정하지 않습니다. 보도자료의 의결일 날짜와 요일 표기에 불일치가 있어 날짜만 기록합니다.",
  },
  "geps-gangbuk-2026": {
    "checkedAt": "2026-09-20",
    "decisionDate": "2026-03-25",
    "sourceLocator": "기관별 조사 결과 문단",
    "lawNote": "개인정보 보호법상 안전조치 의무 등 위반은 보도자료로 확인했습니다. 처분 당시 세부 적용 조문·항·호 및 적용 고시 버전은 의결서 본문 재확인이 필요합니다. 기존 사례의 조문 표기를 확정된 당시 적용조문으로 재사용하지 않습니다.",
    "historicalNote": "문항의 현재 조문은 이 도구의 기준자료(2026-9호)를 따릅니다. 현행·장래 시행 문구를 과거 사건에 소급하지 않으며, 직접 관련은 보호조치의 사실관계가 대응한다는 뜻입니다. 처분 근거 조문의 동일성이나 법 위반 확정을 의미하지 않습니다."
  },
  "blackyak-topic-2025": {
    "checkedAt": "2026-09-20",
    "decisionDate": "2025-07-09",
    "sourceLocator": "두 사업자별 조사 결과 문단",
    "lawNote": "개인정보 보호법상 안전조치 의무 등 위반은 보도자료로 확인했습니다. 처분 당시 세부 적용 조문·항·호 및 적용 고시 버전은 의결서 본문 재확인이 필요합니다. 기존 사례의 조문 표기를 확정된 당시 적용조문으로 재사용하지 않습니다.",
    "historicalNote": "문항의 현재 조문은 이 도구의 기준자료(2026-9호)를 따릅니다. 현행·장래 시행 문구를 과거 사건에 소급하지 않으며, 직접 관련은 보호조치의 사실관계가 대응한다는 뜻입니다. 처분 근거 조문의 동일성이나 법 위반 확정을 의미하지 않습니다."
  },
  "skt-2025": {
    "checkedAt": "2026-09-20",
    "decisionDate": "2025-08-27",
    "sourceLocator": "3. 개인정보 보호법 위반 사항 및 4. 처분 내용",
    "lawNote": "개인정보 보호법상 안전조치 의무 등 위반은 보도자료로 확인했습니다. 처분 당시 세부 적용 조문·항·호 및 적용 고시 버전은 의결서 본문 재확인이 필요합니다. 기존 사례의 조문 표기를 확정된 당시 적용조문으로 재사용하지 않습니다.",
    "historicalNote": "문항의 현재 조문은 이 도구의 기준자료(2026-9호)를 따릅니다. 현행·장래 시행 문구를 과거 사건에 소급하지 않으며, 직접 관련은 보호조치의 사실관계가 대응한다는 뜻입니다. 처분 근거 조문의 동일성이나 법 위반 확정을 의미하지 않습니다."
  },
  "ks-duo-geumneung-2026": {
    "checkedAt": "2026-09-20",
    "decisionDate": "2026-04-22",
    "sourceLocator": "세 사업자별 조사 결과와 시정명령 문단",
    "lawNote": "개인정보 보호법상 안전조치 의무 등 위반은 보도자료로 확인했습니다. 처분 당시 세부 적용 조문·항·호 및 적용 고시 버전은 의결서 본문 재확인이 필요합니다. 기존 사례의 조문 표기를 확정된 당시 적용조문으로 재사용하지 않습니다.",
    "historicalNote": "문항의 현재 조문은 이 도구의 기준자료(2026-9호)를 따릅니다. 현행·장래 시행 문구를 과거 사건에 소급하지 않으며, 직접 관련은 보호조치의 사실관계가 대응한다는 뜻입니다. 처분 근거 조문의 동일성이나 법 위반 확정을 의미하지 않습니다."
  },
  "luxury-saas-2026": {
    "checkedAt": "2026-09-20",
    "decisionDate": "2026-02-11",
    "sourceLocator": "브랜드별 조사 결과 및 이번 조사·처분의 의의",
    "lawNote": "개인정보 보호법상 안전조치 의무 등 위반은 보도자료로 확인했습니다. 처분 당시 세부 적용 조문·항·호 및 적용 고시 버전은 의결서 본문 재확인이 필요합니다. 기존 사례의 조문 표기를 확정된 당시 적용조문으로 재사용하지 않습니다.",
    "historicalNote": "문항의 현재 조문은 이 도구의 기준자료(2026-9호)를 따릅니다. 현행·장래 시행 문구를 과거 사건에 소급하지 않으며, 직접 관련은 보호조치의 사실관계가 대응한다는 뜻입니다. 처분 근거 조문의 동일성이나 법 위반 확정을 의미하지 않습니다."
  },
  "online-services-2024": {
    "checkedAt": "2026-09-20",
    "decisionDate": "2024-08-28",
    "sourceLocator": "사업자별 위반 내용 및 처분 결과",
    "lawNote": "개인정보 보호법상 안전조치 의무 등 위반은 보도자료로 확인했습니다. 처분 당시 세부 적용 조문·항·호 및 적용 고시 버전은 의결서 본문 재확인이 필요합니다. 기존 사례의 조문 표기를 확정된 당시 적용조문으로 재사용하지 않습니다.",
    "historicalNote": "문항의 현재 조문은 이 도구의 기준자료(2026-9호)를 따릅니다. 현행·장래 시행 문구를 과거 사건에 소급하지 않으며, 직접 관련은 보호조치의 사실관계가 대응한다는 뜻입니다. 처분 근거 조문의 동일성이나 법 위반 확정을 의미하지 않습니다."
  }
};
export const decisionReviews: Record<string, DecisionReview> = {
  "제2026-222-454호": {"listingStatus":"confirmed","identityStatus":"filename-date","bodyStatus":"text-only","pdfStatus":"unavailable","checkedAt":"2026-12-12","note":"국가법령정보센터 결정문 11253 · 주문 및 이유 확인. 안건의 국립공주대학교 첨부파일을 선택하세요."},
  "제2026-223-460호": {"listingStatus":"confirmed","identityStatus":"filename-date","bodyStatus":"text-only","pdfStatus":"unavailable","checkedAt":"2026-12-12","note":"국가법령정보센터 결정문 11257 · 주문 및 이유 확인. 안건의 동작구청 첨부파일을 선택하세요."},
  "제2026-223-461호": {"listingStatus":"confirmed","identityStatus":"filename-date","bodyStatus":"text-only","pdfStatus":"unavailable","checkedAt":"2026-12-12","note":"국가법령정보센터 결정문 11269 · 주문 및 이유 확인. 안건의 강남구청 첨부파일을 선택하세요."},
  "제2026-223-462호": {"listingStatus":"confirmed","identityStatus":"filename-date","bodyStatus":"text-only","pdfStatus":"unavailable","checkedAt":"2026-12-12","note":"국가법령정보센터 결정문 11259 · 주문 및 이유 확인. 안건의 구리시청 첨부파일을 선택하세요."},
  "제2026-223-463호": {"listingStatus":"confirmed","identityStatus":"filename-date","bodyStatus":"text-only","pdfStatus":"unavailable","checkedAt":"2026-12-12","note":"국가법령정보센터 결정문 11255 · 주문 및 이유 확인. 안건의 서울수서경찰서 첨부파일을 선택하세요."},
  "제2026-223-472호": {"listingStatus":"confirmed","identityStatus":"filename-date","bodyStatus":"text-only","pdfStatus":"unavailable","checkedAt":"2026-12-12","note":"국가법령정보센터 결정문 11265 · 주문 및 이유 확인. 안건의 한양대구리병원 첨부파일을 선택하세요."},
  "제2026-223-473호": {"listingStatus":"confirmed","identityStatus":"filename-date","bodyStatus":"text-only","pdfStatus":"unavailable","checkedAt":"2026-12-12","note":"국가법령정보센터 결정문 11263 · 주문 및 이유 확인. 안건의 이대서울병원 첨부파일을 선택하세요."},
  "계정 찾기 개선권고 (삼성전자 · 법령정보센터 11267)": {"listingStatus":"confirmed","identityStatus":"filename-date","bodyStatus":"text-only","pdfStatus":"unavailable","checkedAt":"2026-12-12","note":"국가법령정보센터 결정문 11267 · 주문 및 이유 확인. 안건의 삼성전자 첨부파일을 선택하세요."},
  "계정 찾기 개선권고 (엘지전자 · 법령정보센터 11261)": {"listingStatus":"confirmed","identityStatus":"filename-date","bodyStatus":"text-only","pdfStatus":"unavailable","checkedAt":"2026-12-12","note":"국가법령정보센터 결정문 11261 · 주문 및 이유 확인. 안건의 엘지전자 첨부파일을 선택하세요."},
  "제2026-223-477호": {"listingStatus":"confirmed","identityStatus":"filename-date","bodyStatus":"text-only","pdfStatus":"unavailable","checkedAt":"2026-12-12","note":"국가법령정보센터 결정문 11271 · 주문 및 이유 확인. 안건의 아시아나항공 첨부파일을 선택하세요."},
  "제2026-217-390호": { listingStatus: "confirmed", identityStatus: "filename-date", bodyStatus: "text-only", pdfStatus: "unavailable", checkedAt: "2026-11-01", note: "공식 첨부 목록과 국가법령정보센터 텍스트의 의안번호·대상·의결일을 대조. 이미지 표와 PDF/HWP 파일은 미확인." },
  "제2026-217-391호": { listingStatus: "confirmed", identityStatus: "filename-date", bodyStatus: "text-only", pdfStatus: "unavailable", checkedAt: "2026-11-01", note: "공식 첨부 목록과 국가법령정보센터 텍스트의 의안번호·대상·의결일을 대조. 이미지 표와 PDF/HWP 파일은 미확인." },
  "제2025-026-305호": {
    "listingStatus": "confirmed",
    "identityStatus": "filename-date",
    "bodyStatus": "unavailable",
    "pdfStatus": "unavailable",
    "checkedAt": "2026-09-20",
    "note": "공식 게시판에서 문서번호·기관명·게시판 의결일을 대조했습니다. 본문 사실관계와 개별 문서의 의결일은 미확인입니다."
  },
  "제2026-005-025호": {
    "listingStatus": "confirmed",
    "identityStatus": "filename-date",
    "bodyStatus": "unavailable",
    "pdfStatus": "unavailable",
    "checkedAt": "2026-09-20",
    "note": "공식 게시판에서 문서번호·기관명·게시판 의결일을 대조했습니다. 본문 사실관계와 개별 문서의 의결일은 미확인입니다."
  },
  "제2025-015-229호": {
    "listingStatus": "confirmed",
    "identityStatus": "unconfirmed",
    "bodyStatus": "unavailable",
    "pdfStatus": "unavailable",
    "checkedAt": "2026-09-20",
    "note": "공식 게시판의 의결번호·첨부 존재·의결일은 확인했으나 문서 본문과 기관 동일성은 재확인이 필요합니다."
  },
  "제2025-015-230호": {
    "listingStatus": "confirmed",
    "identityStatus": "unconfirmed",
    "bodyStatus": "unavailable",
    "pdfStatus": "unavailable",
    "checkedAt": "2026-09-20",
    "note": "공식 게시판의 의결번호·첨부 존재·의결일은 확인했으나 문서 본문과 기관 동일성은 재확인이 필요합니다."
  },
  "제2025-018-243호": {
    "listingStatus": "unavailable",
    "identityStatus": "unconfirmed",
    "bodyStatus": "unavailable",
    "pdfStatus": "unavailable",
    "checkedAt": "2026-09-20",
    "note": "기존 연결자료입니다. 이번 확인에서 공식 게시판과 PDF에 접근하지 못해 사건 동일성을 재확인하지 못했습니다. 비공개 또는 자료 부재를 뜻하지 않습니다."
  },
  "제2026-006-050호": {
    "listingStatus": "confirmed",
    "identityStatus": "filename-date",
    "bodyStatus": "unavailable",
    "pdfStatus": "unavailable",
    "checkedAt": "2026-09-20",
    "note": "공식 게시판에서 문서번호·기관명·게시판 의결일을 대조했습니다. 본문 사실관계와 개별 문서의 의결일은 미확인입니다."
  },
  "제2026-007-052호": {
    "listingStatus": "confirmed",
    "identityStatus": "filename-date",
    "bodyStatus": "unavailable",
    "pdfStatus": "unavailable",
    "checkedAt": "2026-09-20",
    "note": "공식 게시판에서 문서번호·기관명·게시판 의결일을 대조했습니다. 본문 사실관계와 개별 문서의 의결일은 미확인입니다."
  },
  "제2026-007-053호": {
    "listingStatus": "confirmed",
    "identityStatus": "filename-date",
    "bodyStatus": "unavailable",
    "pdfStatus": "unavailable",
    "checkedAt": "2026-09-20",
    "note": "공식 게시판에서 문서번호·기관명·게시판 의결일을 대조했습니다. 본문 사실관계와 개별 문서의 의결일은 미확인입니다."
  },
  "제2024-014-195호": {
    "listingStatus": "unavailable",
    "identityStatus": "unconfirmed",
    "bodyStatus": "unavailable",
    "pdfStatus": "unavailable",
    "checkedAt": "2026-09-20",
    "note": "기존 연결자료입니다. 이번 확인에서 공식 게시판과 PDF에 접근하지 못해 사건 동일성을 재확인하지 못했습니다. 비공개 또는 자료 부재를 뜻하지 않습니다."
  },
  "제2024-014-196호": {
    "listingStatus": "unavailable",
    "identityStatus": "unconfirmed",
    "bodyStatus": "unavailable",
    "pdfStatus": "unavailable",
    "checkedAt": "2026-09-20",
    "note": "기존 연결자료입니다. 이번 확인에서 공식 게시판과 PDF에 접근하지 못해 사건 동일성을 재확인하지 못했습니다. 비공개 또는 자료 부재를 뜻하지 않습니다."
  },
  "제2024-014-197호": {
    "listingStatus": "unavailable",
    "identityStatus": "unconfirmed",
    "bodyStatus": "unavailable",
    "pdfStatus": "unavailable",
    "checkedAt": "2026-09-20",
    "note": "기존 연결자료입니다. 이번 확인에서 공식 게시판과 PDF에 접근하지 못해 사건 동일성을 재확인하지 못했습니다. 비공개 또는 자료 부재를 뜻하지 않습니다."
  },
  "제2024-014-198호": {
    "listingStatus": "unavailable",
    "identityStatus": "unconfirmed",
    "bodyStatus": "unavailable",
    "pdfStatus": "unavailable",
    "checkedAt": "2026-09-20",
    "note": "기존 연결자료입니다. 이번 확인에서 공식 게시판과 PDF에 접근하지 못해 사건 동일성을 재확인하지 못했습니다. 비공개 또는 자료 부재를 뜻하지 않습니다."
  }
};
export const caseLinks: CaseLink[] = [
  {"questionId":"N-01","caseId":"ice-media-202612","relevance":"direct","reason":"관리자 화면의 외부 접근 제한 및 안전한 인증이 미흡했습니다. 약 8시간 동안 46만 회에 이르는 접근을 확인하고도 후속 조치를 하지 않았고 접속기록도 제대로 보관하지 않았습니다. 약 45만 건의 개인정보가 유출됐습니다.","checkPoint":"관리자 화면의 외부 접속 제한과 인증 설정을 확인하고 반복 조회 경보부터 차단·조사까지의 기록을 대조하세요."},
  {"questionId":"N-02","caseId":"ice-media-202612","relevance":"direct","reason":"관리자 화면의 외부 접근 제한 및 안전한 인증이 미흡했습니다. 약 8시간 동안 46만 회에 이르는 접근을 확인하고도 후속 조치를 하지 않았고 접속기록도 제대로 보관하지 않았습니다. 약 45만 건의 개인정보가 유출됐습니다.","checkPoint":"관리자 화면의 외부 접속 제한과 인증 설정을 확인하고 반복 조회 경보부터 차단·조사까지의 기록을 대조하세요."},
  {"questionId":"N-03","caseId":"ice-media-202612","relevance":"direct","reason":"관리자 화면의 외부 접근 제한 및 안전한 인증이 미흡했습니다. 약 8시간 동안 46만 회에 이르는 접근을 확인하고도 후속 조치를 하지 않았고 접속기록도 제대로 보관하지 않았습니다. 약 45만 건의 개인정보가 유출됐습니다.","checkPoint":"관리자 화면의 외부 접속 제한과 인증 설정을 확인하고 반복 조회 경보부터 차단·조사까지의 기록을 대조하세요."},
  {"questionId":"A-06","caseId":"ice-media-202612","relevance":"substantial","reason":"관리자 화면의 외부 접근 제한 및 안전한 인증이 미흡했습니다. 약 8시간 동안 46만 회에 이르는 접근을 확인하고도 후속 조치를 하지 않았고 접속기록도 제대로 보관하지 않았습니다. 약 45만 건의 개인정보가 유출됐습니다.","checkPoint":"관리자 화면의 외부 접속 제한과 인증 설정을 확인하고 반복 조회 경보부터 차단·조사까지의 기록을 대조하세요."},
  {"questionId":"L-01","caseId":"ice-media-202612","relevance":"direct","reason":"관리자 화면의 외부 접근 제한 및 안전한 인증이 미흡했습니다. 약 8시간 동안 46만 회에 이르는 접근을 확인하고도 후속 조치를 하지 않았고 접속기록도 제대로 보관하지 않았습니다. 약 45만 건의 개인정보가 유출됐습니다.","checkPoint":"관리자 화면의 외부 접속 제한과 인증 설정을 확인하고 반복 조회 경보부터 차단·조사까지의 기록을 대조하세요."},
  {"questionId":"L-03","caseId":"ice-media-202612","relevance":"substantial","reason":"관리자 화면의 외부 접근 제한 및 안전한 인증이 미흡했습니다. 약 8시간 동안 46만 회에 이르는 접근을 확인하고도 후속 조치를 하지 않았고 접속기록도 제대로 보관하지 않았습니다. 약 45만 건의 개인정보가 유출됐습니다.","checkPoint":"관리자 화면의 외부 접속 제한과 인증 설정을 확인하고 반복 조회 경보부터 차단·조사까지의 기록을 대조하세요."},
  {"questionId":"L-04","caseId":"ice-media-202612","relevance":"substantial","reason":"관리자 화면의 외부 접근 제한 및 안전한 인증이 미흡했습니다. 약 8시간 동안 46만 회에 이르는 접근을 확인하고도 후속 조치를 하지 않았고 접속기록도 제대로 보관하지 않았습니다. 약 45만 건의 개인정보가 유출됐습니다.","checkPoint":"관리자 화면의 외부 접속 제한과 인증 설정을 확인하고 반복 조회 경보부터 차단·조사까지의 기록을 대조하세요."},
  {"questionId":"L-06","caseId":"ice-media-202612","relevance":"substantial","reason":"관리자 화면의 외부 접근 제한 및 안전한 인증이 미흡했습니다. 약 8시간 동안 46만 회에 이르는 접근을 확인하고도 후속 조치를 하지 않았고 접속기록도 제대로 보관하지 않았습니다. 약 45만 건의 개인정보가 유출됐습니다.","checkPoint":"관리자 화면의 외부 접속 제한과 인증 설정을 확인하고 반복 조회 경보부터 차단·조사까지의 기록을 대조하세요."},
  {"questionId":"L-07","caseId":"ice-media-202612","relevance":"substantial","reason":"관리자 화면의 외부 접근 제한 및 안전한 인증이 미흡했습니다. 약 8시간 동안 46만 회에 이르는 접근을 확인하고도 후속 조치를 하지 않았고 접속기록도 제대로 보관하지 않았습니다. 약 45만 건의 개인정보가 유출됐습니다.","checkPoint":"관리자 화면의 외부 접속 제한과 인증 설정을 확인하고 반복 조회 경보부터 차단·조사까지의 기록을 대조하세요."},
  {"questionId":"M-15","caseId":"ice-media-202612","relevance":"substantial","reason":"관리자 화면의 외부 접근 제한 및 안전한 인증이 미흡했습니다. 약 8시간 동안 46만 회에 이르는 접근을 확인하고도 후속 조치를 하지 않았고 접속기록도 제대로 보관하지 않았습니다. 약 45만 건의 개인정보가 유출됐습니다.","checkPoint":"관리자 화면의 외부 접속 제한과 인증 설정을 확인하고 반복 조회 경보부터 차단·조사까지의 기록을 대조하세요."},
  {"questionId":"M-07","caseId":"ice-media-202612","relevance":"substantial","reason":"관리자 화면의 외부 접근 제한 및 안전한 인증이 미흡했습니다. 약 8시간 동안 46만 회에 이르는 접근을 확인하고도 후속 조치를 하지 않았고 접속기록도 제대로 보관하지 않았습니다. 약 45만 건의 개인정보가 유출됐습니다.","checkPoint":"관리자 화면의 외부 접속 제한과 인증 설정을 확인하고 반복 조회 경보부터 차단·조사까지의 기록을 대조하세요."},
  {"questionId":"M-09","caseId":"ice-media-202612","relevance":"substantial","reason":"관리자 화면의 외부 접근 제한 및 안전한 인증이 미흡했습니다. 약 8시간 동안 46만 회에 이르는 접근을 확인하고도 후속 조치를 하지 않았고 접속기록도 제대로 보관하지 않았습니다. 약 45만 건의 개인정보가 유출됐습니다.","checkPoint":"관리자 화면의 외부 접속 제한과 인증 설정을 확인하고 반복 조회 경보부터 차단·조사까지의 기록을 대조하세요."},
  {"questionId":"N-05","caseId":"ice-media-202612","relevance":"substantial","reason":"관리자 화면의 외부 접근 제한 및 안전한 인증이 미흡했습니다. 약 8시간 동안 46만 회에 이르는 접근을 확인하고도 후속 조치를 하지 않았고 접속기록도 제대로 보관하지 않았습니다. 약 45만 건의 개인정보가 유출됐습니다.","checkPoint":"관리자 화면의 외부 접속 제한과 인증 설정을 확인하고 반복 조회 경보부터 차단·조사까지의 기록을 대조하세요."},
  {"questionId":"R-02","caseId":"ice-media-202612","relevance":"substantial","reason":"관리자 화면의 외부 접근 제한 및 안전한 인증이 미흡했습니다. 약 8시간 동안 46만 회에 이르는 접근을 확인하고도 후속 조치를 하지 않았고 접속기록도 제대로 보관하지 않았습니다. 약 45만 건의 개인정보가 유출됐습니다.","checkPoint":"관리자 화면의 외부 접속 제한과 인증 설정을 확인하고 반복 조회 경보부터 차단·조사까지의 기록을 대조하세요."},
  {"questionId":"R-06","caseId":"ice-media-202612","relevance":"substantial","reason":"관리자 화면의 외부 접근 제한 및 안전한 인증이 미흡했습니다. 약 8시간 동안 46만 회에 이르는 접근을 확인하고도 후속 조치를 하지 않았고 접속기록도 제대로 보관하지 않았습니다. 약 45만 건의 개인정보가 유출됐습니다.","checkPoint":"관리자 화면의 외부 접속 제한과 인증 설정을 확인하고 반복 조회 경보부터 차단·조사까지의 기록을 대조하세요."},
  {"questionId":"R-08","caseId":"ice-media-202612","relevance":"substantial","reason":"관리자 화면의 외부 접근 제한 및 안전한 인증이 미흡했습니다. 약 8시간 동안 46만 회에 이르는 접근을 확인하고도 후속 조치를 하지 않았고 접속기록도 제대로 보관하지 않았습니다. 약 45만 건의 개인정보가 유출됐습니다.","checkPoint":"관리자 화면의 외부 접속 제한과 인증 설정을 확인하고 반복 조회 경보부터 차단·조사까지의 기록을 대조하세요."},
  {"questionId":"R-10","caseId":"ice-media-202612","relevance":"substantial","reason":"관리자 화면의 외부 접근 제한 및 안전한 인증이 미흡했습니다. 약 8시간 동안 46만 회에 이르는 접근을 확인하고도 후속 조치를 하지 않았고 접속기록도 제대로 보관하지 않았습니다. 약 45만 건의 개인정보가 유출됐습니다.","checkPoint":"관리자 화면의 외부 접속 제한과 인증 설정을 확인하고 반복 조회 경보부터 차단·조사까지의 기록을 대조하세요."},
  {"questionId":"R-14","caseId":"ice-media-202612","relevance":"substantial","reason":"관리자 화면의 외부 접근 제한 및 안전한 인증이 미흡했습니다. 약 8시간 동안 46만 회에 이르는 접근을 확인하고도 후속 조치를 하지 않았고 접속기록도 제대로 보관하지 않았습니다. 약 45만 건의 개인정보가 유출됐습니다.","checkPoint":"관리자 화면의 외부 접속 제한과 인증 설정을 확인하고 반복 조회 경보부터 차단·조사까지의 기록을 대조하세요."},
  {"questionId":"R-15","caseId":"ice-media-202612","relevance":"substantial","reason":"관리자 화면의 외부 접근 제한 및 안전한 인증이 미흡했습니다. 약 8시간 동안 46만 회에 이르는 접근을 확인하고도 후속 조치를 하지 않았고 접속기록도 제대로 보관하지 않았습니다. 약 45만 건의 개인정보가 유출됐습니다.","checkPoint":"관리자 화면의 외부 접속 제한과 인증 설정을 확인하고 반복 조회 경보부터 차단·조사까지의 기록을 대조하세요."},
  {"questionId":"R-19","caseId":"ice-media-202612","relevance":"substantial","reason":"관리자 화면의 외부 접근 제한 및 안전한 인증이 미흡했습니다. 약 8시간 동안 46만 회에 이르는 접근을 확인하고도 후속 조치를 하지 않았고 접속기록도 제대로 보관하지 않았습니다. 약 45만 건의 개인정보가 유출됐습니다.","checkPoint":"관리자 화면의 외부 접속 제한과 인증 설정을 확인하고 반복 조회 경보부터 차단·조사까지의 기록을 대조하세요."},
  {"questionId":"R-25","caseId":"ice-media-202612","relevance":"substantial","reason":"관리자 화면의 외부 접근 제한 및 안전한 인증이 미흡했습니다. 약 8시간 동안 46만 회에 이르는 접근을 확인하고도 후속 조치를 하지 않았고 접속기록도 제대로 보관하지 않았습니다. 약 45만 건의 개인정보가 유출됐습니다.","checkPoint":"관리자 화면의 외부 접속 제한과 인증 설정을 확인하고 반복 조회 경보부터 차단·조사까지의 기록을 대조하세요."},
  {"questionId":"N-01","caseId":"dec12-454","relevance":"substantial","reason":"웹방화벽 적용 대상에서 발전기금 사이트가 빠졌고, 본인 확인을 거치지 않고 타인의 기부 정보에 접근하거나 엑셀 파일을 받을 수 있었습니다.","checkPoint":"모든 운영 도메인이 방화벽에 등록됐는지 확인하고 조회·파일 제공 단계마다 권한을 검증하세요."},
  {"questionId":"N-02","caseId":"dec12-454","relevance":"substantial","reason":"웹방화벽 적용 대상에서 발전기금 사이트가 빠졌고, 본인 확인을 거치지 않고 타인의 기부 정보에 접근하거나 엑셀 파일을 받을 수 있었습니다.","checkPoint":"모든 운영 도메인이 방화벽에 등록됐는지 확인하고 조회·파일 제공 단계마다 권한을 검증하세요."},
  {"questionId":"N-05","caseId":"dec12-454","relevance":"direct","reason":"웹방화벽 적용 대상에서 발전기금 사이트가 빠졌고, 본인 확인을 거치지 않고 타인의 기부 정보에 접근하거나 엑셀 파일을 받을 수 있었습니다.","checkPoint":"모든 운영 도메인이 방화벽에 등록됐는지 확인하고 조회·파일 제공 단계마다 권한을 검증하세요."},
  {"questionId":"M-26","caseId":"dec12-454","relevance":"substantial","reason":"웹방화벽 적용 대상에서 발전기금 사이트가 빠졌고, 본인 확인을 거치지 않고 타인의 기부 정보에 접근하거나 엑셀 파일을 받을 수 있었습니다.","checkPoint":"모든 운영 도메인이 방화벽에 등록됐는지 확인하고 조회·파일 제공 단계마다 권한을 검증하세요."},
  {"questionId":"A-06","caseId":"dec12-454","relevance":"substantial","reason":"웹방화벽 적용 대상에서 발전기금 사이트가 빠졌고, 본인 확인을 거치지 않고 타인의 기부 정보에 접근하거나 엑셀 파일을 받을 수 있었습니다.","checkPoint":"모든 운영 도메인이 방화벽에 등록됐는지 확인하고 조회·파일 제공 단계마다 권한을 검증하세요."},
  {"questionId":"M-07","caseId":"dec12-454","relevance":"substantial","reason":"웹방화벽 적용 대상에서 발전기금 사이트가 빠졌고, 본인 확인을 거치지 않고 타인의 기부 정보에 접근하거나 엑셀 파일을 받을 수 있었습니다.","checkPoint":"모든 운영 도메인이 방화벽에 등록됐는지 확인하고 조회·파일 제공 단계마다 권한을 검증하세요."},
  {"questionId":"R-06","caseId":"dec12-454","relevance":"substantial","reason":"웹방화벽 적용 대상에서 발전기금 사이트가 빠졌고, 본인 확인을 거치지 않고 타인의 기부 정보에 접근하거나 엑셀 파일을 받을 수 있었습니다.","checkPoint":"모든 운영 도메인이 방화벽에 등록됐는지 확인하고 조회·파일 제공 단계마다 권한을 검증하세요."},
  {"questionId":"R-08","caseId":"dec12-454","relevance":"substantial","reason":"웹방화벽 적용 대상에서 발전기금 사이트가 빠졌고, 본인 확인을 거치지 않고 타인의 기부 정보에 접근하거나 엑셀 파일을 받을 수 있었습니다.","checkPoint":"모든 운영 도메인이 방화벽에 등록됐는지 확인하고 조회·파일 제공 단계마다 권한을 검증하세요."},
  {"questionId":"R-25","caseId":"dec12-454","relevance":"substantial","reason":"웹방화벽 적용 대상에서 발전기금 사이트가 빠졌고, 본인 확인을 거치지 않고 타인의 기부 정보에 접근하거나 엑셀 파일을 받을 수 있었습니다.","checkPoint":"모든 운영 도메인이 방화벽에 등록됐는지 확인하고 조회·파일 제공 단계마다 권한을 검증하세요."},
  {"questionId":"M-15","caseId":"dec12-460","relevance":"substantial","reason":"다른 사람의 영문 주민등록등본을 교부한 뒤 유출 사실을 인지하고도 통지와 신고를 기한 내에 마치지 않았습니다.","checkPoint":"사고 인지 시각을 기록하고 정보주체 통지와 위원회 신고의 대상·기한·담당자를 각각 확인하세요."},
  {"questionId":"R-02","caseId":"dec12-460","relevance":"substantial","reason":"다른 사람의 영문 주민등록등본을 교부한 뒤 유출 사실을 인지하고도 통지와 신고를 기한 내에 마치지 않았습니다.","checkPoint":"사고 인지 시각을 기록하고 정보주체 통지와 위원회 신고의 대상·기한·담당자를 각각 확인하세요."},
  {"questionId":"M-15","caseId":"dec12-461","relevance":"substantial","reason":"두 민원인의 영문 등·초본을 서로 바꿔 교부한 뒤 유출 사실을 인지하고도 통지를 기한 내에 마치지 않았습니다.","checkPoint":"사고 인지 시각을 기록하고 정보주체 통지와 위원회 신고의 대상·기한·담당자를 각각 확인하세요."},
  {"questionId":"R-02","caseId":"dec12-461","relevance":"substantial","reason":"두 민원인의 영문 등·초본을 서로 바꿔 교부한 뒤 유출 사실을 인지하고도 통지를 기한 내에 마치지 않았습니다.","checkPoint":"사고 인지 시각을 기록하고 정보주체 통지와 위원회 신고의 대상·기한·담당자를 각각 확인하세요."},
  {"questionId":"M-15","caseId":"dec12-462","relevance":"substantial","reason":"타인의 정보가 담긴 주민등록증을 잘못 교부한 뒤 유출 사실을 인지하고도 신고를 기한 내에 마치지 않았습니다.","checkPoint":"사고 인지 시각을 기록하고 정보주체 통지와 위원회 신고의 대상·기한·담당자를 각각 확인하세요."},
  {"questionId":"R-02","caseId":"dec12-462","relevance":"substantial","reason":"타인의 정보가 담긴 주민등록증을 잘못 교부한 뒤 유출 사실을 인지하고도 신고를 기한 내에 마치지 않았습니다.","checkPoint":"사고 인지 시각을 기록하고 정보주체 통지와 위원회 신고의 대상·기한·담당자를 각각 확인하세요."},
  {"questionId":"M-15","caseId":"dec12-463","relevance":"substantial","reason":"동명이인의 사건을 혼동해 결정문을 문자로 잘못 발송한 뒤 유출 사실을 인지하고도 통지와 신고를 기한 내에 마치지 않았습니다.","checkPoint":"사고 인지 시각을 기록하고 정보주체 통지와 위원회 신고의 대상·기한·담당자를 각각 확인하세요."},
  {"questionId":"R-02","caseId":"dec12-463","relevance":"substantial","reason":"동명이인의 사건을 혼동해 결정문을 문자로 잘못 발송한 뒤 유출 사실을 인지하고도 통지와 신고를 기한 내에 마치지 않았습니다.","checkPoint":"사고 인지 시각을 기록하고 정보주체 통지와 위원회 신고의 대상·기한·담당자를 각각 확인하세요."},
  {"questionId":"M-15","caseId":"dec12-472","relevance":"substantial","reason":"직원이 전자의무기록을 휴대전화로 촬영해 지인에게 전송한 뒤 유출 사실을 인지하고도 통지와 신고를 기한 내에 마치지 않았습니다.","checkPoint":"사고 인지 시각을 기록하고 정보주체 통지와 위원회 신고의 대상·기한·담당자를 각각 확인하세요."},
  {"questionId":"R-02","caseId":"dec12-472","relevance":"substantial","reason":"직원이 전자의무기록을 휴대전화로 촬영해 지인에게 전송한 뒤 유출 사실을 인지하고도 통지와 신고를 기한 내에 마치지 않았습니다.","checkPoint":"사고 인지 시각을 기록하고 정보주체 통지와 위원회 신고의 대상·기한·담당자를 각각 확인하세요."},
  {"questionId":"M-15","caseId":"dec12-473","relevance":"substantial","reason":"다른 환자의 진료의뢰서를 잘못 전달한 뒤 유출 사실을 인지하고도 신고를 기한 내에 마치지 않았습니다.","checkPoint":"사고 인지 시각을 기록하고 정보주체 통지와 위원회 신고의 대상·기한·담당자를 각각 확인하세요."},
  {"questionId":"R-02","caseId":"dec12-473","relevance":"substantial","reason":"다른 환자의 진료의뢰서를 잘못 전달한 뒤 유출 사실을 인지하고도 신고를 기한 내에 마치지 않았습니다.","checkPoint":"사고 인지 시각을 기록하고 정보주체 통지와 위원회 신고의 대상·기한·담당자를 각각 확인하세요."},
  {"questionId":"A-06","caseId":"dec12-account-0","relevance":"substantial","reason":"계정 찾기 과정에서 일부 가린 타인 계정 정보가 표시될 수 있었습니다. 위원회는 법 위반으로 단정하지 않고 본인 계정만 안내하도록 권고했습니다.","checkPoint":"계정 복구 과정에서 타인의 계정 정보가 노출되지 않도록 본인 확인과 결과 표시 범위를 검토하세요."},
  {"questionId":"N-05","caseId":"dec12-account-0","relevance":"substantial","reason":"계정 찾기 과정에서 일부 가린 타인 계정 정보가 표시될 수 있었습니다. 위원회는 법 위반으로 단정하지 않고 본인 계정만 안내하도록 권고했습니다.","checkPoint":"계정 복구 과정에서 타인의 계정 정보가 노출되지 않도록 본인 확인과 결과 표시 범위를 검토하세요."},
  {"questionId":"R-25","caseId":"dec12-account-0","relevance":"substantial","reason":"계정 찾기 과정에서 일부 가린 타인 계정 정보가 표시될 수 있었습니다. 위원회는 법 위반으로 단정하지 않고 본인 계정만 안내하도록 권고했습니다.","checkPoint":"계정 복구 과정에서 타인의 계정 정보가 노출되지 않도록 본인 확인과 결과 표시 범위를 검토하세요."},
  {"questionId":"A-06","caseId":"dec12-account-1","relevance":"substantial","reason":"계정 찾기 과정에서 일부 가린 타인 계정 정보가 표시될 수 있었습니다. 위원회는 법 위반으로 단정하지 않고 본인 계정만 안내하도록 권고했습니다.","checkPoint":"계정 복구 과정에서 타인의 계정 정보가 노출되지 않도록 본인 확인과 결과 표시 범위를 검토하세요."},
  {"questionId":"N-05","caseId":"dec12-account-1","relevance":"substantial","reason":"계정 찾기 과정에서 일부 가린 타인 계정 정보가 표시될 수 있었습니다. 위원회는 법 위반으로 단정하지 않고 본인 계정만 안내하도록 권고했습니다.","checkPoint":"계정 복구 과정에서 타인의 계정 정보가 노출되지 않도록 본인 확인과 결과 표시 범위를 검토하세요."},
  {"questionId":"R-25","caseId":"dec12-account-1","relevance":"substantial","reason":"계정 찾기 과정에서 일부 가린 타인 계정 정보가 표시될 수 있었습니다. 위원회는 법 위반으로 단정하지 않고 본인 계정만 안내하도록 권고했습니다.","checkPoint":"계정 복구 과정에서 타인의 계정 정보가 노출되지 않도록 본인 확인과 결과 표시 범위를 검토하세요."},
  {"questionId":"M-26","caseId":"dec12-477","relevance":"substantial","reason":"시스템 도입 전에 소스코드 취약점 점검과 시험이 미흡해 특정 경로에서 다른 고객의 정보가 노출됐습니다.","checkPoint":"서비스 도입·변경 전에 각 접근 경로에서 다른 고객의 정보가 표시되지 않는지 확인하세요."},
  {"questionId":"N-05","caseId":"dec12-477","relevance":"direct","reason":"시스템 도입 전에 소스코드 취약점 점검과 시험이 미흡해 특정 경로에서 다른 고객의 정보가 노출됐습니다.","checkPoint":"서비스 도입·변경 전에 각 접근 경로에서 다른 고객의 정보가 표시되지 않는지 확인하세요."},
  {"questionId":"R-25","caseId":"dec12-477","relevance":"substantial","reason":"시스템 도입 전에 소스코드 취약점 점검과 시험이 미흡해 특정 경로에서 다른 고객의 정보가 노출됐습니다.","checkPoint":"서비스 도입·변경 전에 각 접근 경로에서 다른 고객의 정보가 표시되지 않는지 확인하세요."},
  {"questionId": "L-03", "caseId": "jenertec-2026-217-390", "relevance": "direct", "reason": "취급자의 시스템 접속기록을 1년 이상 보관하지 않아 당시 기준 제8조제1항 위반을 인정했다.", "checkPoint": "일반 보관 대상의 보관기간을 확인하세요."},
  {"questionId": "M-15", "caseId": "jenertec-2026-217-390", "relevance": "substantial", "reason": "유출 통지를 포함한 대응체계를 마련하라는 시정명령이 있었다.", "checkPoint": "사고 인지 시 통지·신고 책임과 절차를 계획에 반영했는지 확인하세요."},
  {"questionId": "R-02", "caseId": "jenertec-2026-217-390", "relevance": "substantial", "reason": "통지 지연 후 유출사고 대응체계 마련을 명령했다. 부록 평가 대상 여부는 확인되지 않았다.", "checkPoint": "사고 인지부터 통지까지 책임과 절차를 확인하세요."},
  {"questionId": "R-06", "caseId": "jenertec-2026-217-390", "relevance": "substantial", "reason": "방화벽이 국내 IP 전체에 접근을 허용했다. 부록의 평가조건은 별도로 판단한다.", "checkPoint": "실제 허용한 IP가 인가된 대상인지 확인하세요."},
  {"questionId": "R-12", "caseId": "jenertec-2026-217-390", "relevance": "substantial", "reason": "DB 관리 프로그램에 IP 제한이 없어 외부인이 접속할 수 있었다.", "checkPoint": "DB에 연결하는 관리 도구에도 접근을 제한하세요."},
  {"questionId": "L-03", "caseId": "sbridge-2026-217-391", "relevance": "direct", "reason": "회원 DB 취급자의 접속기록을 1년간 보관하지 않아 구 고시 제5조제1항 위반을 인정했다.", "checkPoint": "접속기록이 보관기간에 걸쳐 조회되는지 확인하세요."},
  {"questionId": "M-26", "caseId": "sbridge-2026-217-391", "relevance": "direct", "reason": "웹의 파일 업로드 취약점을 점검하고 개선하는 조치를 소홀히 했다.", "checkPoint": "확인한 웹 취약점의 개선 여부를 점검하세요."},
  {"questionId": "R-08", "caseId": "sbridge-2026-217-391", "relevance": "substantial", "reason": "웹서버 접속 IP를 다시 분석하는 침입 탐지·차단 운영을 소홀히 했다.", "checkPoint": "서버 경보의 탐지 및 후속 조치를 확인하세요."},
  {"questionId": "R-25", "caseId": "sbridge-2026-217-391", "relevance": "substantial", "reason": "파일 업로드 취약점의 점검·개선 미흡이 확인됐다. 부록 문항의 연간 주기를 당시 처분 근거로 해석하지 않는다.", "checkPoint": "웹 취약점 진단 후 보완이 완료됐는지 확인하세요."},
  { questionId: "N-01", caseId: "jenertec-2026-217-390", relevance: "direct", reason: "웹·DB서버와 DB 관리 프로그램의 IP 접근통제 미흡을 의결서 텍스트에서 확인.", checkPoint: "DB 관리 프로그램까지 허용 IP를 제한하는지 확인하세요." },
  { questionId: "E-01", caseId: "jenertec-2026-217-390", relevance: "direct", reason: "이용자 비밀번호를 평문으로 저장한 사실과 당시 제7조제1항 위반 판단 확인.", checkPoint: "현행 문항의 일방향 비밀번호 저장 방식과 실제 구현을 확인하세요." },
  { questionId: "N-02", caseId: "sbridge-2026-217-391", relevance: "direct", reason: "웹서버 접속 IP 재분석 등 악성행위 탐지·차단 운영 미흡 확인.", checkPoint: "접속 IP 분석과 경보 후속조치가 이루어지는지 확인하세요." },
  { questionId: "N-05", caseId: "sbridge-2026-217-391", relevance: "direct", reason: "파일 업로드 확장자 검사·실행권한 제한 등 취약점 보완 미이행 확인.", checkPoint: "파일 업로드를 통한 비인가 실행·유출 방지 조치를 확인하세요." },
  { questionId: "M-24", caseId: "daekyo-2026-10", relevance: "direct", reason: "보호책임자의 계획 이행 점검 소홀.", checkPoint: "이행 점검의 실효성을 확인하세요." },
  { questionId: "N-01", caseId: "daekyo-2026-10", relevance: "direct", reason: "관계사 서버의 불필요한 DB 접근 허용.", checkPoint: "접근 허용 범위를 확인하세요." },
  { questionId: "N-02", caseId: "daekyo-2026-10", relevance: "direct", reason: "탐지 안내 이후 분석·차단 미흡.", checkPoint: "경보 후속조치를 확인하세요." },
  { questionId: "E-01", caseId: "younghoon-medical-2026-10", relevance: "direct", reason: "회원 비밀번호 저장 암호화 미흡.", checkPoint: "안전한 일방향 암호화를 확인하세요." },
  { questionId: "M-26", caseId: "younghoon-medical-2026-10", relevance: "direct", reason: "웹 취약점 점검·개선 미흡.", checkPoint: "진단과 보완 이력을 확인하세요." },
  { questionId: "N-05", caseId: "younghoon-medical-2026-10", relevance: "direct", reason: "홈페이지 입력값 검증 등 유출 방지 미흡.", checkPoint: "SQL 인젝션 방어를 확인하세요." },
  {
    "questionId": "A-02",
    "caseId": "geps-gangbuk-2026",
    "relevance": "direct",
    "reason": "공무원연금공단이 업무 변경으로 자격을 잃은 담당자의 권한을 말소하지 않은 사실이 확인되었다.",
    "checkPoint": "인사변경 내역과 실제 권한 회수 시점을 대조하세요."
  },
  {
    "questionId": "N-01",
    "caseId": "geps-gangbuk-2026",
    "relevance": "direct",
    "reason": "강북구청이 시스템 접근 IP를 제한하지 않은 사실이 확인되었다.",
    "checkPoint": "관리자 페이지의 외부 노출과 IP 허용 정책을 확인하세요."
  },
  {
    "questionId": "N-04",
    "caseId": "geps-gangbuk-2026",
    "relevance": "direct",
    "reason": "강북구청의 외부접속에 안전한 접속·인증수단이 없었다. 현재 비이용자 정보 문항과 보호조치의 실질을 비교한다.",
    "checkPoint": "비이용자 정보 시스템인지 확인하고 외부 접속수단을 점검하세요."
  },
  {
    "questionId": "E-01",
    "caseId": "geps-gangbuk-2026",
    "relevance": "direct",
    "reason": "강북구청이 비밀번호에 안전하지 않은 암호화 알고리즘을 적용하였다.",
    "checkPoint": "비밀번호의 일방향 암호화 방식과 알고리즘을 확인하세요."
  },
  {
    "questionId": "L-01",
    "caseId": "geps-gangbuk-2026",
    "relevance": "direct",
    "reason": "공무원연금공단·강북구청의 취급자 접속기록 보관·관리 미흡이 확인되었다. 확대된 현행 기록대상 전체 위반을 의미하지 않는다.",
    "checkPoint": "취급자 기록과 현행 확대 대상의 기록을 나누어 확인하세요."
  },
  {
    "questionId": "L-03",
    "caseId": "geps-gangbuk-2026",
    "relevance": "direct",
    "reason": "강북구청이 취급자의 접속기록을 1년 이상 보관·관리하지 않았다.",
    "checkPoint": "보관기간과 실제 조회 가능한 가장 오래된 기록을 대조하세요."
  },
  {
    "questionId": "L-06",
    "caseId": "geps-gangbuk-2026",
    "relevance": "direct",
    "reason": "공무원연금공단이 기관별 담당자의 접속기록 점검을 소홀히 하였다. 현행 계획기반 주기와 당시 기준은 구분한다.",
    "checkPoint": "접속기록 점검 결과와 다운로드 확인 이력을 확인하세요."
  },
  {
    "questionId": "H-01",
    "caseId": "geps-gangbuk-2026",
    "relevance": "reference",
    "reason": "권한 말소 실패는 인사정보 연계의 필요성을 보여주지만 제16조의 연계 의무 위반을 확인한 것은 아니다.",
    "checkPoint": "사례의 운영상 문제를 참고하되 현재 문항의 별도 요건과 증적을 확인하세요."
  },
  {
    "questionId": "H-02",
    "caseId": "geps-gangbuk-2026",
    "relevance": "reference",
    "reason": "비자격자 승인 사례이나 인사정보 미등록자 계정 발급 금지 조항에 따른 처분인지는 확인되지 않았다.",
    "checkPoint": "사례의 운영상 문제를 참고하되 현재 문항의 별도 요건과 증적을 확인하세요."
  },
  {
    "questionId": "T-01",
    "caseId": "geps-gangbuk-2026",
    "relevance": "reference",
    "reason": "접속기록 점검 소홀 사례이며 제17조의 자동화 분석 기능 미구축을 처분한 것으로 확인되지 않았다.",
    "checkPoint": "사례의 운영상 문제를 참고하되 현재 문항의 별도 요건과 증적을 확인하세요."
  },
  {
    "questionId": "S-06",
    "caseId": "geps-gangbuk-2026",
    "relevance": "reference",
    "reason": "실제 권한관리 실패 사례다. 공공시스템별 내부 관리계획 내용 누락을 직접 입증하지 않는다.",
    "checkPoint": "사례의 운영상 문제를 참고하되 현재 문항의 별도 요건과 증적을 확인하세요."
  },
  {
    "questionId": "N-05",
    "caseId": "blackyak-topic-2025",
    "relevance": "direct",
    "reason": "두 사업자의 SQL 삽입 취약점 방치로 웹사이트에서 개인정보가 유출되었다.",
    "checkPoint": "입력값 검증과 SQL 삽입 취약점 조치 결과를 확인하세요."
  },
  {
    "questionId": "N-03",
    "caseId": "blackyak-topic-2025",
    "relevance": "direct",
    "reason": "블랙야크의 외부 관리자 접속에 아이디·비밀번호 외 안전한 인증수단이 없었다.",
    "checkPoint": "외부 관리자 접속의 다중인증을 실제로 시험하세요."
  },
  {
    "questionId": "L-01",
    "caseId": "blackyak-topic-2025",
    "relevance": "direct",
    "reason": "한국토픽교육센터가 취급자의 시스템 접속기록을 보관·관리하지 않았다.",
    "checkPoint": "시스템 접속·처리기록의 실제 생성과 보관을 확인하세요."
  },
  {
    "questionId": "M-26",
    "caseId": "blackyak-topic-2025",
    "relevance": "reference",
    "reason": "웹 취약점 점검 미흡은 확인되지만 내부 관리계획에 따른 이행 여부 자체의 처분은 확인되지 않았다.",
    "checkPoint": "계획상 취약점 점검 범위와 수행·개선 이력을 대조하세요."
  },
  {
    "questionId": "M-11",
    "caseId": "blackyak-topic-2025",
    "relevance": "reference",
    "reason": "실제 취약점 점검 실패 사례다. 계획에 취약점 점검 내용을 누락했다고 단정할 수 없다.",
    "checkPoint": "내부 관리계획에 점검·개선 방법이 포함되었는지 별도로 확인하세요."
  },
  {
    "questionId": "R-25",
    "caseId": "blackyak-topic-2025",
    "relevance": "reference",
    "reason": "SQL 삽입 취약점 미조치 사례다. 부록의 연 1회 진단 또는 상시 자동차단이라는 평가조건 자체를 판단한 처분은 아니다.",
    "checkPoint": "위험도 분석 부록에서 요구하는 진단주기 또는 자동차단 증적을 확인하세요."
  },
  {
    "questionId": "M-01",
    "caseId": "skt-2025",
    "relevance": "direct",
    "reason": "보도자료에서 내부 관리계획 수립·시행 소홀을 명시하였다.",
    "checkPoint": "핵심 시스템 전체를 포함한 관리계획과 승인·시행 이력을 확인하세요."
  },
  {
    "questionId": "M-24",
    "caseId": "skt-2025",
    "relevance": "reference",
    "reason": "관리계획 점검 소홀은 명시되나 연 1회 및 책임주체별 세부요건 위반은 원문 확인이 필요하다.",
    "checkPoint": "보호책임자 점검의 주체·주기·범위를 별도로 확인하세요."
  },
  {
    "questionId": "A-06",
    "caseId": "skt-2025",
    "relevance": "direct",
    "reason": "서버 계정정보를 보호하지 않고 HSS 조회 인증절차를 생략한 사실이 확인되었다.",
    "checkPoint": "서버 계정정보 보호와 개인정보 조회 인증을 확인하세요."
  },
  {
    "questionId": "N-01",
    "caseId": "skt-2025",
    "relevance": "direct",
    "reason": "외부망에서 내부 관리망 서버로의 접근을 제한하지 않았다.",
    "checkPoint": "인터넷과 내부 시스템 사이의 허용 규칙을 확인하세요."
  },
  {
    "questionId": "N-02",
    "caseId": "skt-2025",
    "relevance": "direct",
    "reason": "침입탐지 로그를 확인하지 않는 등 유출 시도 탐지·대응이 미흡하였다.",
    "checkPoint": "경보를 분석하고 실제 후속조치를 남기는지 확인하세요."
  },
  {
    "questionId": "E-02",
    "caseId": "skt-2025",
    "relevance": "direct",
    "reason": "유심 인증키를 평문으로 저장한 사실이 확인되었다. 생체정보가 아닌 인증정보 저장 사례다.",
    "checkPoint": "인증정보 종류를 식별하고 저장 암호화를 확인하세요."
  },
  {
    "questionId": "V-01",
    "caseId": "skt-2025",
    "relevance": "direct",
    "reason": "백신을 설치하지 않았으며 이를 대신하는 보안조치도 미흡하였다.",
    "checkPoint": "운영체제별 보안프로그램과 대체조치를 확인하세요."
  },
  {
    "questionId": "V-04",
    "caseId": "skt-2025",
    "relevance": "direct",
    "reason": "공개된 OS 취약점 패치를 장기간 적용하지 않았다.",
    "checkPoint": "보안공지 수신부터 패치 완료까지의 이력을 확인하세요."
  },
  {
    "questionId": "R-01",
    "caseId": "skt-2025",
    "relevance": "reference",
    "reason": "CPO 관리 범위가 일부 IT 서비스에 한정된 사례다. 위험도 분석 부록의 평가 결과를 뜻하지 않는다.",
    "checkPoint": "CPO의 실제 관리 범위에 점검 시스템이 포함되는지 확인하세요."
  },
  {
    "questionId": "M-04",
    "caseId": "skt-2025",
    "relevance": "reference",
    "reason": "CPO 역할의 실질적 제한 사례이며 내부 관리계획의 역할·책임 문구 누락 여부는 별도 확인이 필요하다.",
    "checkPoint": "계획상 역할과 실제 보고·감독 체계가 일치하는지 확인하세요."
  },
  {
    "questionId": "A-07",
    "caseId": "ks-duo-geumneung-2026",
    "relevance": "direct",
    "reason": "듀오정보가 회원DB 인증 반복 실패 시 접근제한을 설정하지 않았다.",
    "checkPoint": "실패 횟수 제한과 잠금 동작을 확인하세요."
  },
  {
    "questionId": "R-20",
    "caseId": "ks-duo-geumneung-2026",
    "relevance": "direct",
    "reason": "듀오정보의 회원DB 반복 인증실패 제한 부재가 직접 확인된다. 해당 조치만 연결하며 암호화 예외 판정을 뜻하지 않는다.",
    "checkPoint": "DB와 관련 시스템의 인증 실패 차단을 확인하세요."
  },
  {
    "questionId": "E-01",
    "caseId": "ks-duo-geumneung-2026",
    "relevance": "direct",
    "reason": "듀오정보 비밀번호에 안전하지 않은 암호화 알고리즘을 적용하였다.",
    "checkPoint": "비밀번호 저장 알고리즘을 확인하세요."
  },
  {
    "questionId": "E-04",
    "caseId": "ks-duo-geumneung-2026",
    "relevance": "direct",
    "reason": "금릉공원묘원의 이용자 주민등록번호 평문 보관이 확인되었다.",
    "checkPoint": "이용자 고유식별정보의 저장 암호화를 확인하세요."
  },
  {
    "questionId": "E-10",
    "caseId": "ks-duo-geumneung-2026",
    "relevance": "direct",
    "reason": "금릉공원묘원이 인터넷 구간 개인정보 전송에 암호화 통신을 적용하지 않았다.",
    "checkPoint": "전송 경로 전체의 암호화 적용을 확인하세요."
  },
  {
    "questionId": "N-01",
    "caseId": "ks-duo-geumneung-2026",
    "relevance": "direct",
    "reason": "KS한국고용정보가 외부 시스템 접근을 IP로 제한하지 않았다.",
    "checkPoint": "외부접속 허용 범위를 점검하세요."
  },
  {
    "questionId": "N-04",
    "caseId": "ks-duo-geumneung-2026",
    "relevance": "reference",
    "reason": "KS 시스템에는 인사·상담 정보가 혼재한다. 비이용자 정보 전용 조건이 확정되지 않아 참고 사례로 연결한다.",
    "checkPoint": "이용자·비이용자 정보와 처리 경로를 구분하세요."
  },
  {
    "questionId": "X-01",
    "caseId": "ks-duo-geumneung-2026",
    "relevance": "reference",
    "reason": "보유기간 경과 정보의 미파기 사례이며 완전파괴 등 특정 파기방법 위반을 입증한 것은 아니다.",
    "checkPoint": "파기 시점과 복원불가한 파기방법을 각각 확인하세요."
  },
  {
    "questionId": "M-14",
    "caseId": "ks-duo-geumneung-2026",
    "relevance": "reference",
    "reason": "파기 지침 수립 명령은 확인되나 시행 전 개정 계획항목 위반으로 소급하지 않는다.",
    "checkPoint": "현재 의무와 개정 준비평가를 구분하여 파기 계획을 확인하세요."
  },
  {
    "questionId": "N-01",
    "caseId": "luxury-saas-2026",
    "relevance": "direct",
    "reason": "세 명품브랜드사의 SaaS 접속 IP 제한 미적용이 확인되었다.",
    "checkPoint": "외부 SaaS에도 접속 제한 정책을 적용했는지 확인하세요."
  },
  {
    "questionId": "N-03",
    "caseId": "luxury-saas-2026",
    "relevance": "direct",
    "reason": "루이비통이 취급자 외부접속에 안전한 인증수단을 적용하지 않았다.",
    "checkPoint": "SaaS 외부접속 인증을 확인하세요."
  },
  {
    "questionId": "L-06",
    "caseId": "luxury-saas-2026",
    "relevance": "direct",
    "reason": "디올이 다운로드 등 접속기록을 월 1회 이상 점검하지 않았다. 당시 월 1회 기준을 현행 계획기반 주기로 바꿔 표현하지 않는다.",
    "checkPoint": "현재 적용되는 점검 주기와 다운로드 점검 이력을 확인하세요."
  },
  {
    "questionId": "A-01",
    "caseId": "luxury-saas-2026",
    "relevance": "reference",
    "reason": "대량 다운로드 도구 제한 미흡과 최소권한 필요성을 설명한 사례다. 현재 세부 차등부여 요건의 처분 여부는 추가 확인이 필요하다.",
    "checkPoint": "역할별 권한과 대량 다운로드 기능을 검토하세요."
  },
  {
    "questionId": "N-05",
    "caseId": "online-services-2024",
    "relevance": "direct",
    "reason": "한화호텔앤드리조트가 예약 절차 변경 후 타인 정보 조회 가능성을 검증하지 않았다.",
    "checkPoint": "기능 변경 시 다른 정보주체 데이터가 노출되는지 시험하세요."
  },
  {
    "questionId": "V-04",
    "caseId": "online-services-2024",
    "relevance": "direct",
    "reason": "현대자동차 고객지원 앱의 상용소프트웨어 보안패치 지연이 확인되었다.",
    "checkPoint": "상용소프트웨어의 패치 적용 이력을 확인하세요."
  },
  {
    "questionId": "L-01",
    "caseId": "online-services-2024",
    "relevance": "direct",
    "reason": "띵스플로우의 취급자 시스템 접속기록 미보존이 확인되었다.",
    "checkPoint": "접속기록의 실제 생성과 보관을 확인하세요."
  }
];
