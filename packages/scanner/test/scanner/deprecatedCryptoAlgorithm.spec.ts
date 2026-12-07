import Check from '../../src/check';
import { loadRule } from '../../src/configuration/configurationProvider';
import { scan } from '../util';

it('deprecated crypto algorithm', async () => {
  const rule = await loadRule('deprecated-crypto-algorithm');
  const { findings } = await scan(
    new Check(rule),
    'test/fixtures/appmaps/Crypt_deprecated_algorithms.appmap.json'
  );
  expect(findings.map((f) => [f.event.id, f.message])).toEqual([
    [2, 'Deprecated crypto algorithm: AES-128-CBC'],
    [12, 'Deprecated crypto algorithm: SHA1'],
  ]);
  const finding1 = findings[0];
  expect(finding1.ruleId).toEqual('deprecated-crypto-algorithm');
  expect(finding1.relatedEvents).toHaveLength(1);
});

it('deprecated crypto algorithm labelled on the receiver, by older agents', async () => {
  const rule = await loadRule('deprecated-crypto-algorithm');
  const { findings } = await scan(
    new Check(rule),
    'test/fixtures/ruby/fixture/tmp/appmap/minitest/Crypt_crypt_aes_128_cbc.appmap.json'
  );
  expect(findings).toHaveLength(1);
  const finding1 = findings[0];
  expect(finding1.ruleId).toEqual('deprecated-crypto-algorithm');
  expect(finding1.event.id).toEqual(2);
  expect(finding1.message).toEqual(`Deprecated crypto algorithm: AES-128-CBC`);
  expect(finding1.relatedEvents).toHaveLength(1);
  expect(finding1.eventsModifiedDate).not.toBeUndefined();
  expect(finding1.scopeModifiedDate).not.toBeUndefined();
});
