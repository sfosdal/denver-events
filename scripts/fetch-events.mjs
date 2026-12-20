#!/usr/bin/env node
import './failures.mjs';
import { build } from './build.mjs';

await build({
  feedUrl: 'https://denver.here.events/events.json',
  archiveUrl: 'https://raw.githubusercontent.com/sfosdal/denver-events/archive/events-archive.json',
});
