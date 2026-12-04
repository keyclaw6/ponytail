#!/usr/bin/env node
// ponytail — PreToolUse hook on the subagent tools (Claude Code Agent, Codex spawn_agent)
//
// A subagent prompt that starts with "/ponytail lite|full|ultra" gets that
// level's ruleset in place of the line (getSubagentPrompt); any other prompt
// passes through untouched.

const { getSubagentPrompt } = require('./ponytail-instructions');
const { bindSession, isCodeBuddy, readMode } = require('./ponytail-runtime');

// Claude Code names the prompt `prompt`, Codex `message`.
const FIELDS = ['prompt', 'message'];

let input = '';
let done = false;

function finish() {
  if (done) return;
  done = true;
  try {
    const data = JSON.parse(input.replace(/^﻿/, ''));
    const toolInput = data.tool_input || {};
    const field = FIELDS.find((name) => typeof toolInput[name] === 'string');
    // The parent's live level reaches every subagent (ponytail-subagent.js) unless a matcher
    // scopes it or the host drops SubagentStart output (CodeBuddy); without a session id the
    // level read could be another session's. In those cases the ruleset stays.
    bindSession(data.session_id);
    const inherited = data.session_id && !process.env.PONYTAIL_SUBAGENT_MATCHER && !isCodeBuddy ? readMode() : null;
    const prompt = field && getSubagentPrompt(toolInput[field], inherited);
    if (!prompt) return;
    process.stdout.write(JSON.stringify({
      hookSpecificOutput: {
        hookEventName: 'PreToolUse',
        // Both harnesses apply updatedInput only together with allow.
        permissionDecision: 'allow',
        updatedInput: { ...toolInput, [field]: prompt },
      },
    }));
  } catch (e) {
    // Silent fail: an unreadable payload starts the subagent unchanged.
  }
}

process.stdin.on('data', chunk => { input += chunk; });
// Never block the tool call (#443, #790): same fallback as the other hooks.
process.stdin.on('end', () => { finish(); process.exit(0); });
process.stdin.on('error', () => { finish(); process.exit(0); });
setTimeout(() => { finish(); process.exit(0); }, 1000);
