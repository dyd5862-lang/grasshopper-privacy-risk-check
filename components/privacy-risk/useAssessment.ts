"use client";
import { encryptionConclusion } from '../../lib/privacy-risk/evaluation';

import { useEffect,useMemo,useState, type SetStateAction } from "react";
import type { CaseRecord } from "../../app/cases-data";
import { caseRecords } from "../../app/cases-data";
import { checks } from "../../lib/privacy-risk/checks";
import { defaultReaderPreferences,answerLabel } from "../../lib/privacy-risk/constants";
import { usePrivateAssessment } from "../privacy/usePrivateAssessment";
import { newRisk, parseRisk } from "../../lib/privacy-risk/restore";
import { evaluateAssessment } from "../../lib/privacy-risk/evaluation";
import type { Answer,CasePeriod,CaseYear,Evidence,Filter,Profile,ReaderPreferences,Screen } from "../../lib/privacy-risk/types";

import { loadReaderPreferences,saveReaderPreferences } from "../../lib/privacy-risk/storage";

import { createResultData } from "../../lib/privacy-risk/report";

import { filterCases } from "../../lib/privacy-risk/case-search";

export function useAssessment() {

  const privacy = usePrivateAssessment("risk", newRisk, parseRisk);
  const { screen, profile, answers, evidence, originalSourceVersion = "2026.11" } = privacy.state;
  const { update } = privacy;
  const setScreen = (screen: Screen) => update(s => ({ ...s, screen }));
  const setProfile = (input: SetStateAction<Profile>) => update(s => ({ ...s, profile: typeof input === "function" ? input(s.profile) : input }));
  const setAnswers = (input: SetStateAction<Record<number, Answer>>) => update(s => ({ ...s, answers: typeof input === "function" ? input(s.answers) : input }));
  const setEvidence = (input: SetStateAction<Record<number, Evidence[]>>) => update(s => ({ ...s, evidence: typeof input === "function" ? input(s.evidence) : input }));
  const [expanded, setExpanded] = useState<number | null>(null);
  const [evidenceFor, setEvidenceFor] = useState<number | null>(null);
  const [detailFor, setDetailFor] = useState<number | null>(null);
  const [guideFor, setGuideFor] = useState<number | null>(null);
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");
  const [selectedCase, setSelectedCase] = useState<CaseRecord | null>(null);
  const [caseListFor, setCaseListFor] = useState<number | null>(null);
  const [caseTopic, setCaseTopic] = useState("전체");
  const [caseInstitution, setCaseInstitution] = useState("전체");
  const [caseDisposition, setCaseDisposition] = useState("전체");
  const [casePeriod, setCasePeriod] = useState<CasePeriod>("all");
  const [caseYear, setCaseYear] = useState<CaseYear>("all");
  const [caseQuery, setCaseQuery] = useState("");
  const [showItemIndex, setShowItemIndex] = useState(false);
  const [showReferences, setShowReferences] = useState(false);
  const [readerPreferences, setReaderPreferences] = useState<ReaderPreferences>(defaultReaderPreferences);
  const [readerReady, setReaderReady] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      try { setReaderPreferences(loadReaderPreferences(localStorage)); } catch { /* Use in-memory preferences. */ }
      setReaderReady(true);
    });

    return () => {
      window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = readerPreferences.theme;
    document.documentElement.style.setProperty("--reader-text-delta", `${readerPreferences.fontSize - 17}px`);
    document.documentElement.style.setProperty("--reader-line-height", String(readerPreferences.lineHeight));
    if (readerReady) { try { saveReaderPreferences(localStorage, readerPreferences); } catch { /* Use in-memory preferences. */ } }
  }, [readerPreferences, readerReady]);

  useEffect(() => {
    const handleFullscreen = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", handleFullscreen);
    return () => document.removeEventListener("fullscreenchange", handleFullscreen);
  }, []);

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setDetailFor(null);
        setEvidenceFor(null);
        setSelectedCase(null);
      }
    };
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, []);

  // 안내서의 점검표는 기관 기준 11개와 시스템 기준 15개로 구성됩니다.
  // 홈페이지 운영 여부는 기본정보로만 기록하고, 전체 26개 항목은 항상
  // 표시하여 사용자가 각 항목에서 직접 "해당 없음"을 판단하도록 합니다.
  const applicableChecks = checks;

  const completed = applicableChecks.filter((item) => answers[item.id]).length;
  const progress = applicableChecks.length ? Math.round((completed / applicableChecks.length) * 100) : 0;
  const targetStatus = useMemo(() => ({
    tone: profile.identifiers.includes("주민등록번호") ? "danger" : "neutral",
    title: "적용대상 및 암호화 기준 확인",
    body: encryptionConclusion(profile, answers),
  }), [profile, answers]);

  const counts = useMemo(() => {
    const base = { yes: 0, no: 0, unknown: 0, na: 0, evidenceMissing: 0 };
    applicableChecks.forEach((item) => {
      const answer = answers[item.id];
      if (answer) base[answer] += 1;
      if (answer === "yes" && !(evidence[item.id]?.length > 0)) base.evidenceMissing += 1;
    });
    return base;
  }, [answers, evidence, applicableChecks]);

  const evaluation = evaluateAssessment(counts, applicableChecks.length);

  const attentionItems = useMemo(
    () =>
      applicableChecks.filter((item) => {
        const answer = answers[item.id];
        return !answer || answer === "no" || answer === "unknown" || (answer === "yes" && !evidence[item.id]?.length);
      }),
    [answers, evidence, applicableChecks]
  );

  const filteredChecks = useMemo(() => {
    return applicableChecks.filter((item) => {
      const matchesQuery = `${item.id} ${item.category} ${item.question}`.toLowerCase().includes(query.toLowerCase());
      const matchesFilter =
        filter === "all" ||
        (filter === "institution" && item.scope === "institution") ||
        (filter === "system" && item.scope === "system") ||
        (filter === "unanswered" && !answers[item.id]) ||
        (filter === "attention" && attentionItems.some((target) => target.id === item.id));
      return matchesQuery && matchesFilter;
    });
  }, [filter, query, applicableChecks, answers, attentionItems]);

  const activeCheck = filteredChecks.find((item) => item.id === expanded) ?? filteredChecks[0] ?? applicableChecks[0];

  const filteredCases = useMemo(() => {
    return filterCases(caseRecords, { caseTopic, caseInstitution, caseDisposition, casePeriod, caseQuery, caseYear });
  }, [caseTopic, caseInstitution, caseDisposition, casePeriod, caseQuery, caseYear]);

  const casesForItem = (itemId: number) => caseRecords.filter((record) => record.itemIds.includes(itemId));

  const openCases = (itemId?: number) => {
    if (itemId) {
      const item = checks.find((check) => check.id === itemId);
      setCaseTopic(item?.id === 1 ? "개인정보 보호책임자" : item?.id === 3 ? "수탁자 관리·감독" : item?.category === "웹 기반" ? "웹 보안" : item?.standard.includes("제8조") ? "접속기록" : item?.standard.includes("제5조") ? "접근권한" : item?.standard.includes("제9조") ? "보안패치" : "접근통제");
    } else {
      setCaseTopic("전체");
    }
    setScreen("cases");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const startCheck = () => {
    setScreen("profile");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const updateIdentifier = (identifier: string) => {
    setProfile((current) => ({
      ...current,
      identifiers: current.identifiers.includes(identifier)
        ? current.identifiers.filter((item) => item !== identifier)
        : [...current.identifiers, identifier],
    }));
  };

  const beginQuestions = () => {
    setExpanded(applicableChecks.find((item) => !answers[item.id])?.id ?? applicableChecks[0]?.id ?? null);
    setScreen("check");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const setAnswer = (id: number, answer: Answer) => {
    setAnswers((current) => ({ ...current, [id]: answer }));
  };

  const goNextItem = (id: number) => {
    const currentIndex = applicableChecks.findIndex((item) => item.id === id);
    const next = applicableChecks[currentIndex + 1];
    if (next) {
      setFilter("all");
      setQuery("");
      setExpanded(next.id);
      window.scrollTo({ top: 180, behavior: "smooth" });
    } else {
      goResult();
    }
  };

  const addEvidence = (id: number, entry: Evidence) => {
    setEvidence((current) => ({ ...current, [id]: [...(current[id] ?? []), entry] }));
    setEvidenceFor(null);
  };

  const resetAll = () => {
    if (!window.confirm("입력한 기본정보, 답변과 증적 기록을 모두 지울까요?")) return;
    void privacy.remove(true);
    setExpanded(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const updateReaderPreference = <Key extends keyof ReaderPreferences>(key: Key, value: ReaderPreferences[Key]) => {
    setReaderPreferences((current) => ({ ...current, [key]: value }));
  };

  const resetReaderPreferences = () => setReaderPreferences(defaultReaderPreferences);

  const toggleFullscreen = async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
    } catch {
      setIsFullscreen(Boolean(document.fullscreenElement));
    }
  };

  const goResult = () => {
    setScreen("result");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const shared = {
    title: "개인정보 위험도 분석 결과",
    summary: [`완료 ${completed} / ${applicableChecks.length} · 이행 ${counts.yes} · 미이행 ${counts.no} · 증적 미기록 ${counts.evidenceMissing}`, evaluation.message, encryptionConclusion(profile, answers)],
    results: checks.map(q => ({ id: String(q.id), question: q.question, answer: answers[q.id] ? answerLabel[answers[q.id]] : "미답변" })),
  };
  const backup = () => ({ ...createResultData(profile, answers, evidence, checks, new Date(), originalSourceVersion),
    tool: "grasshopper-risk", kind: "backup", version: 1, state: privacy.state });
  const activeDetail = detailFor ? checks.find((item) => item.id === detailFor) : null;
  const activeGuideItem = guideFor ? checks.find((item) => item.id === guideFor) : null;
  const activeCaseListItem = caseListFor ? checks.find((item) => item.id === caseListFor) : null;

  return { originalSourceVersion, encryptionResult: encryptionConclusion(profile, answers), screen, setScreen, profile, setProfile, answers, setAnswers, evidence, setEvidence, expanded, setExpanded, evidenceFor, setEvidenceFor, detailFor, setDetailFor, guideFor, setGuideFor, filter, setFilter, query, setQuery, selectedCase, setSelectedCase, caseListFor, setCaseListFor, caseTopic, setCaseTopic, caseInstitution, setCaseInstitution, caseDisposition, setCaseDisposition, casePeriod, setCasePeriod, caseYear, setCaseYear, caseQuery, setCaseQuery, showItemIndex, setShowItemIndex, showReferences, setShowReferences, privacy, shared, backup, readerPreferences, setReaderPreferences, readerReady, setReaderReady, isFullscreen, setIsFullscreen, applicableChecks, completed, progress, targetStatus, counts, evaluation, attentionItems, filteredChecks, activeCheck, filteredCases, casesForItem, openCases, startCheck, updateIdentifier, beginQuestions, setAnswer, goNextItem, addEvidence, resetAll, updateReaderPreference, resetReaderPreferences, toggleFullscreen, goResult, activeDetail, activeGuideItem, activeCaseListItem };
}
export type AssessmentController = ReturnType<typeof useAssessment>;
