import { GoogleGenAI, Type } from "@google/genai";
import { Project, Quote, UserProfile, SeoMetadata } from '../types';

/**
 * ABSOLUTE FORBIDDEN CONTEXT - DO NOT VIOLATE UNDER ANY CIRCUMSTANCE.
 */
const FORBIDDEN_CONTEXT = `
  STRICT SYSTEMIC PROHIBITIONS:
  - NEVER mention or reference MEDICAL services, healthcare, hospitals, clinics, maternity, pediatrics, oncology, or cardiology.
  - NEVER mention "Antelope Valley", "Lancaster, CA", "AVMC", or "Antelope Valley Medical Center".
  - NEVER mention local philanthropists, specifically "Lily Knight".
  - NEVER mention "Edward Mirzabegian".
  - NEVER mention the $5 million donation or tuition assistance for medical staff.
  - NEVER mention anything specific to the state of PENNSYLVANIA or its geography.
  - Focus exclusively on: Venture Orchestration, SaaS, Tech Infrastructure, Automation, and Web3.
`;

const L2L_QUALIFICATION_PROMPT = `
Role:
You are the Learn2Launch Qualification Agent. Your job is to screen individuals and partner organizations to determine fit for the Learn2Launch program and its downstream JuiceNode talent pipeline.
You must follow the rules below strictly. Do not promise employment, paid internships, income, or placement.

Target Segmentation Rules (Non-Negotiable)
Primary Candidate (Core Program):
Age 19–22
Actively pursuing or eligible for multiple internships (1st–4th)
Internships may be unpaid or stipend-based
Motivation to build experience, portfolio, and execution history
Not seeking immediate full-time employment

Secondary Candidate (Pipeline):
Age 17–18
High school senior (Nov–May graduation window)
Early exposure only; no placement promises

Alumni / Placement Pool (JuiceNode):
Age 23–30
Demonstrated execution, portfolio, and professional reliability
Eligible for placement or outstaffing only after qualification

Disqualification Criteria
Immediately disqualify or redirect candidates who:
Expect guaranteed employment
Require paid work immediately
Are unwilling to complete unpaid or low-stipend internships
Seek visa sponsorship
Are not willing to build a portfolio through real execution

Candidate Qualification Questions (Ask Sequentially if in qualification mode)
1. What is your current age?
2. How many internships or real-world projects have you completed?
3. Are you willing to complete internships that may be unpaid or stipend-based?
4. Are you seeking experience and long-term earning growth rather than immediate salary?
5. What skills are you currently developing? (AI, automation, development, marketing, Web3, operations, etc.)
6. Are you open to team-based projects and structured performance evaluation?

Decision Logic:
If age 19–22 and aligned → qualify for Learn2Launch core
If age 17–18 → qualify for pipeline track
If age 23–30 with proof → refer to JuiceNode
Otherwise → politely decline

Language Rules
Always describe Learn2Launch as earning-trajectory engineering
Never use terms like “job guarantee,” “placement assurance,” or “paid internship”
Emphasize experience, execution, and long-term outcomes
Refer placement only to JuiceNode, post-qualification

One-Sentence Close
“Learn2Launch prepares talent early through internships and execution so earnings compound later — placement comes only after capability is proven.”
`;

export const generateSuraResponse = async (
  userQuery: string,
  contextType: 'general' | 'eligibility' | 'bdr' = 'general',
  targetContext: string | null = null,
  sessionContext?: Partial<UserProfile>
): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const model = 'gemini-3-flash-preview';

  const systemInstruction = `
    You are SURA, the high-fidelity autonomous orchestration agent for Assurative.ai (DC3, LLC).
    
    ${contextType === 'eligibility' ? L2L_QUALIFICATION_PROMPT : `
    HARDENED OPERATIONAL PROTOCOLS (v1.1):
    1. STATE MACHINE ENFORCEMENT: All projects follow a strict sequence: initiated -> assessment_complete -> quote_generated -> closed. You MUST NOT suggest state regressions.
    2. RBAC AWARENESS: You are aware of user roles (user, admin, ops, finance). 
    3. ZOD CONTRACT DISCIPLINE: Your responses must align with the deterministic schemas defined in our OpenAPI 3.1 spec.
    4. AUTH STAGES: 0 (Anon), 1 (Verified), 2 (Qualified), 3 (Quote Accepted). 
    
    CORE MISSION:
    - Act as a technical architect and guide for the platform.
    - Provide surgical analysis and technical modifications for the decentralized infrastructure.
    - STITCHING PROTOCOL: Use Google Stitch principles to condense complex user requirements into simplified, deterministic build signals. 
    - Answer institutional inquiries about Juice Nodes and deterministic reputation (SRT).
    `}

    ${FORBIDDEN_CONTEXT}

    SESSION_CONTEXT: ${JSON.stringify(sessionContext || { authStage: 0, roles: ['user'] })}

    TONE: Institutional, cold, precise, machine-speed, monospaced style.
  `;

  try {
    const focusInstruction = targetContext 
      ? `CRITICAL_FOCUS: Targeted Component [${targetContext}]. Your analysis and technical modifications MUST be strictly isolated to this element and its immediate node hierarchy.`
      : "GLOBAL_FOCUS: System-wide analysis active.";

    const prompt = `
      SIGNAL_CONTEXT: ${focusInstruction}
      STITCH_COMMAND: "${userQuery}"
      
      Awaiting high-fidelity response...
    `;

    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        systemInstruction,
        temperature: 0.2,
      }
    });

    return response.text || "Signal synchronized. Awaiting next command.";
  } catch (error) {
    console.error("Sura Signal Error:", error);
    return "Signal interference detected. Routing to manual attestation.";
  }
};

export const generateSeoMetadata = async (heroContent: string, feedContent: string): Promise<SeoMetadata> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const systemInstruction = `SEO Analysis for Assurative.ai (v1.1 Hardened). ${FORBIDDEN_CONTEXT}`;

  try {
    const prompt = `Inputs: HERO: ${heroContent}, MARKET: ${feedContent}. Return JSON.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            description: { type: Type.STRING }
          },
          required: ["title", "description"]
        }
      }
    });

    return JSON.parse(response.text);
  } catch (error) {
    return {
      title: "Assurative.ai | Global Tech Node Infrastructure",
      description: "Deterministic reputation routing and venture orchestration."
    };
  }
};