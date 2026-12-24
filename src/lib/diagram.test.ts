import { describe, expect, it } from 'vitest';
import { layoutNode, lintDiagram, textProblems, withDefaults, wrapText } from './diagram';

const node = (id: string, x: number, y = 40) => ({ id, label: id, x, y, w: 120, h: 60 });
const diagram = (overrides: Record<string, unknown> = {}) =>
  withDefaults({ id: 'd', nodes: [node('a', 20), node('b', 300)], edges: [{ from: 'a', to: 'b', step: 1 }], steps: ['A calls B.'], ...overrides });

describe('lintDiagram', () => {
  it('accepts a clean layout', () => {
    expect(lintDiagram(diagram())).toEqual([]);
  });

  it('reports overlapping nodes', () => {
    expect(lintDiagram(diagram({ nodes: [node('a', 20), node('b', 60)] }))).toContain('nodes "a" and "b" overlap');
  });

  it('reports a node outside the viewBox', () => {
    expect(lintDiagram(diagram({ nodes: [node('a', 20), node('b', 760)] }))).toContain('node "b" leaves the viewBox');
  });

  it('reports an edge that crosses a third node', () => {
    const nodes = [node('a', 20), node('mid', 300), node('b', 600)];
    const problems = lintDiagram(diagram({ nodes, edges: [{ from: 'a', to: 'b', step: 1 }] }));
    expect(problems).toContain('edge a->b crosses node "mid"');
  });

  it('reports an edge to a missing node and a step with no edge', () => {
    const problems = lintDiagram(diagram({ edges: [{ from: 'a', to: 'ghost' }], steps: ['Orphan step.'] }));
    expect(problems).toEqual(expect.arrayContaining(['edge a->ghost references a missing node', 'step 1 has no edge']));
  });

  it('reports text that YAML flow style cut at a comma', () => {
    const nodes = [{ ...node('a', 20), sub: 'Wait', 'then poll again': null }, node('b', 300)];
    expect(lintDiagram(diagram({ nodes }))).toContain('node "a" has text cut at a comma before "then poll again"; quote the value');
  });
});

describe('text layout', () => {
  const box = (label: string, sub?: string) => ({ id: 'n', label, sub, x: 0, y: 0, w: 150, h: 86, icon: 'route-53' });

  it('keeps text that fits on one line and splits longer text evenly in two', () => {
    expect(wrapText('Route 53', 17)).toEqual(['Route 53']);
    expect(wrapText('Verificação de integridade', 17)).toEqual(['Verificação', 'de integridade']);
    expect(wrapText('CloudFormationExecutionRole', 17)).toEqual(['CloudFormationExecutionRole']);
  });

  it('shrinks the icon to make room for a second line', () => {
    const short = layoutNode(box('Route 53', 'failover'));
    const long = layoutNode(box('Route 53', 'roteamento de failover'));
    expect(short.rows).toHaveLength(2);
    expect(long.rows.map((r) => r.text)).toEqual(['Route 53', 'roteamento', 'de failover']);
    expect(long.icon!.width).toBeLessThan(short.icon!.width);
    expect(long.rows.at(-1)!.y).toBeLessThan(86);
  });

  it('reports text that two lines cannot hold', () => {
    const d = (label: string) => withDefaults({ id: 'd', nodes: [box(label)] });
    expect(textProblems(d('Verificação de integridade'))).toEqual([]);
    expect(textProblems(d('Superrepresentatividade'))).toEqual(['"Superrepresentatividade" is wider than box "n"']);
  });
});
