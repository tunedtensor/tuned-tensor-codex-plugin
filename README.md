# <img src="plugins/tuned-tensor/assets/logo.png" width="36" height="36" alt=""> TT for Codex

Use the `tt` CLI in Codex to train, evaluate and serve models. Tuned Tensor maintains the plugin and marketplace.

## Install

Add the marketplace and install the plugin:

```bash
codex plugin marketplace add tunedtensor/tuned-tensor-codex-plugin --ref main
codex plugin add tuned-tensor@tunedtensor
```

Start a new Codex thread after installing so the skills are available.

## Using the plugin

Install the CLI on Node.js 22.19 or newer and check what the installed version supports.

```bash
npm install -g --ignore-scripts @tuned-tensor/cli
tt --version
tt commands --json
tt commands describe "pipeline run" --json
```

The setup skill checks the installation and helps select a Pi model if you want chat.
The fine-tuning skill creates or reviews `tunedtensor.json`, previews the workflow
and inspects results. The serving skill verifies and serves a local model.

Workflow commands require no agent setup. For chat, choose a local endpoint
or a provider you trust with the conversation and tool results. For AWS GPU
execution use `runtime.gpu` in the same project file. Read the
[AWS guide](https://github.com/tunedtensor/tuned-tensor-cli/blob/main/docs/local-runtime/aws-gpu.md)
before incurring charges.

Older releases without command discovery support `tt --help` and per-command help.
Use the installed flags. Run `plugins/tuned-tensor/scripts/check-tt.sh` to check
compatibility or `node plugins/tuned-tensor/scripts/test-tt.mjs` to test the
installed executable in a temporary project.

## Update

```bash
codex plugin marketplace upgrade tunedtensor
codex plugin add tuned-tensor@tunedtensor
```

Start a new Codex thread after updating.

## Sources

- [Tuned Tensor](https://tunedtensor.com/)
- [Documentation](https://tunedtensor.com/docs)
- [CLI repository](https://github.com/tunedtensor/tuned-tensor-cli)
