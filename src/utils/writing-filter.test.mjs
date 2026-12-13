import assert from 'node:assert/strict';
import { test } from 'node:test';
import { matchesWriting } from './writing-filter.ts';

test('filters by topic and a case-insensitive keyword together', () => {
	const title = 'What an agent needs to read a Slack thread';
	assert.equal(matchesWriting('agents', ' SLACK ', 'agents', title), true);
	assert.equal(matchesWriting('memory', 'slack', 'agents', title), false);
	assert.equal(matchesWriting('all', 'slack', 'agents', title), true);
	assert.equal(matchesWriting('agents', 'billing', 'agents', title), false);
});
