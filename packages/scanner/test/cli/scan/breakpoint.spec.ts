import { buildAppMap } from '@appland/models';
import { BreakOnLabel } from '../../../src/cli/scan/breakpoint';

describe('BreakOnLabel', () => {
  const appMap = buildAppMap({
    classMap: [
      {
        type: 'class',
        name: 'Signer',
        children: [
          {
            type: 'function',
            name: 'sign',
            static: false,
            location: 'app/signer.rb:5',
            labels: ['crypto.sign'],
          },
        ],
      },
    ],
    events: [
      {
        id: 1,
        thread_id: 1,
        event: 'call',
        path: 'app/signer.rb',
        defined_class: 'Signer',
        method_id: 'sign',
        static: false,
        lineno: 5,
        labels: ['crypto.algorithm.RSA'],
      },
      { id: 2, thread_id: 1, event: 'return', parent_id: 1 },
    ],
  }).build();
  const event = appMap.events[0];
  const context = { counter: 1, depth: 0, eventName: 'call', event };

  it("matches a label of the call's function", () => {
    expect(new BreakOnLabel('crypto.sign').condition(context)).toBe(true);
  });

  it("matches a label of the call's own", () => {
    expect(new BreakOnLabel('crypto.algorithm.RSA').condition(context)).toBe(true);
  });

  it('does not match an absent label', () => {
    expect(new BreakOnLabel('crypto.algorithm.DSA').condition(context)).toBe(false);
  });
});
