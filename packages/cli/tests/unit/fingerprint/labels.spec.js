const { buildAppMap } = require('@appland/models');
const Labels = require('../../../src/fingerprint/canonicalize/labels');

describe('Labels', () => {
  test("includes function labels and calls' own labels", () => {
    const appmap = buildAppMap({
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

    expect(Labels(appmap).sort()).toEqual(['crypto.algorithm.RSA', 'crypto.sign']);
  });
});
