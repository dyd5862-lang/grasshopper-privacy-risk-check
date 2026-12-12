"use client";
import { usePrivateAssessment } from "../privacy/usePrivateAssessment";
import { initialState, parseAssessment } from "../../lib/ai-hacking/storage";

export function useLocalAssessment() {
  return usePrivateAssessment("ai-hacking", initialState, parseAssessment);
}
