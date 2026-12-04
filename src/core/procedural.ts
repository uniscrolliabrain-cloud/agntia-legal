import {z} from 'zod';
const ref=z.string().trim().min(1).max(256);
export const reviewBriefSchema=z.object({matterRef:ref,revisionRef:ref,jurisdictionRef:ref.optional(),documentRefs:z.array(ref).max(500),checks:z.array(z.object({requirementRef:ref,status:z.enum(['supported','contradicted','unknown','not_applicable']),evidenceRefs:z.array(ref).max(30),reason:z.string().trim().min(1).max(2000)}).strict()).max(500)}).strict();
export function prepareLegalReview(raw:unknown){
 const x=reviewBriefSchema.parse(raw);
 if(new Set(x.checks.map(c=>c.requirementRef)).size!==x.checks.length)throw Error('DUPLICATE_REQUIREMENT');
 const unresolved=x.checks.filter(c=>c.status==='unknown'||!c.evidenceRefs.length).map(c=>c.requirementRef);
 const contradicted=x.checks.filter(c=>c.status==='contradicted').map(c=>c.requirementRef);
 const missing=[...(!x.jurisdictionRef?['jurisdiction']:[]),...(!x.documentRefs.length?['documents']:[]),...(!x.checks.length?['requirements']:[])];
 return {...x,missing,unresolved,contradicted,state:missing.length||unresolved.length||contradicted.length?'review_blocked':'review_required',certifiesCompliance:false as const,authorizesEffect:false as const};
}
export const authorizationBriefSchema=z.object({operationRef:ref,scopeRef:ref,decision:z.enum(['unknown','denied','recorded_allow']),decisionRef:ref.optional(),expiresAt:z.string().datetime().optional(),asOf:z.string().datetime()}).strict();
export function describeAuthorization(raw:unknown){
 const x=authorizationBriefSchema.parse(raw);
 const candidate=x.decision==='recorded_allow'&&!!x.decisionRef&&!!x.expiresAt&&Date.parse(x.expiresAt)>Date.parse(x.asOf);
 return {operationRef:x.operationRef,scopeRef:x.scopeRef,phase:candidate?'explanation':'blocked_explanation',state:candidate?'recorded_decision_requires_verification':'not_confirmed',authorizesEffect:false as const};
}
