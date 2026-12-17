---
name: tuned-tensor
description: Set up the Tuned Tensor CLI, discover installed commands and select a local or API model for optional Pi chat.
---

# Tuned Tensor

Use structured CLI arguments and check exit status and JSON before reporting success.
Read the installed catalog first. Look up exact paths before suggesting flags.

```bash
tt --version
tt commands --json
tt commands describe "pipeline run" --json
tt status --json
```

If command discovery is unavailable, inspect the installed command's help. Avoid guessing missing flags. Install with `npm install -g --ignore-scripts @tuned-tensor/cli` only when requested.

Use the fine-tuning skill to review or train a project. Use the serving skill to verify and serve a model. The saved project is `tunedtensor.json`. Training runs on user-controlled hardware. Read the [AWS guide](https://github.com/tunedtensor/tuned-tensor-cli/blob/main/docs/local-runtime/aws-gpu.md) before configuring an existing instance via `runtime.gpu`.

## Optional Pi chat

Workflow commands work independently of model selection. For chat, the user selects a tool-capable local endpoint or API provider. The provider receives chat and tool content. Keep credentials and private data out of prompts and logs. See the [local endpoint example](https://github.com/tunedtensor/tuned-tensor-cli/blob/main/docs/agent.md). Use the shell's hidden `/login` for provider credentials, then `/model` to choose a model.

```bash
tt agent models --all --json
tt agent status --json
```

For direct setup, use the actual IDs from the catalog. Only add the optional tool check if the user agrees to a synthetic provider request.

```bash
tt agent configure --provider PROVIDER --model MODEL --thinking off
```

Launch `tt` interactively. Explain each proposed change and let the user review and approve it. Never treat a preview or a proposal as completed training.
