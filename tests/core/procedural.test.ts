import {describe,it,expect} from 'vitest';
import {prepareLegalReview,describeAuthorization} from '../../src/core/procedural.js';
const base={matterRef:'m',revisionRef:'v',jurisdictionRef:'j',documentRefs:['d'],checks:[{requirementRef:'r',status:'supported',evidenceRefs:['e'],reason:'fixture'}]};
describe('legal preparation',()=>{
 it('never certifies compliance',()=>expect(prepareLegalReview(base).certifiesCompliance).toBe(false));
 it('blocks empty or unsupported evidence',()=>{for(const checks of [[],[{...base.checks[0],evidenceRefs:[]}],[{...base.checks[0],status:'unknown'}]])expect(prepareLegalReview({...base,checks}).state).toBe('review_blocked');});
 it('rejects duplicate requirements',()=>expect(()=>prepareLegalReview({...base,checks:[...base.checks,...base.checks]})).toThrow());
 it('expired decision blocks',()=>expect(describeAuthorization({operationRef:'o',scopeRef:'s',decision:'recorded_allow',decisionRef:'d',expiresAt:'2026-12-01T00:00:00Z',asOf:'2026-12-04T00:00:00Z'}).state).toBe('not_confirmed'));
 it('recorded allow never grants authority',()=>expect(describeAuthorization({operationRef:'o',scopeRef:'s',decision:'recorded_allow',decisionRef:'d',expiresAt:'2026-12-05T00:00:00Z',asOf:'2026-12-04T00:00:00Z'}).authorizesEffect).toBe(false));
});
