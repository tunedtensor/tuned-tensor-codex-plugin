---
name: tuned-tensor-fine-tune
description: Create a Tuned Tensor spec, preview a local or user-owned AWS GPU pipeline, train and inspect results.
---

# Train a project

Inspect existing files and use the installed command catalog. Preserve the project ID, unrelated settings, data and lockfile. Only initialize in a new project.

```bash
tt init --name "Customer Support Bot" --model Qwen/Qwen3.5-2B --json
```

Replace the placeholder prompt and examples. Provide distinct training and evaluation inputs. Adapters can use `dataset_prebuilt` instead of inline examples. Use `--engine foundation` without a base model for training from scratch. Use `--engine decision` for a decision model and review its criteria and labels.

```bash
tt spec validate --json
tt validate tunedtensor.json --json
tt pipeline validate --spec tunedtensor.json --json
tt pipeline plan --spec tunedtensor.json --json
tt pipeline run --spec tunedtensor.json --dry-run --json
```

The document check covers the spec alone. Project validation checks settings and reports missing cached datasets. Review hashes, stages, targets, split and warnings. Resolve conflicting legacy settings with a reviewed migration. Preview never trains or downloads.

For local CUDA inspect `tt hardware`. For AWS, follow the [AWS GPU guide](https://github.com/tunedtensor/tuned-tensor-cli/blob/main/docs/local-runtime/aws-gpu.md). Use an existing running instance and set `runtime.gpu` in the spec. Keep step targets local. Verify AWS profile, SSH host identity, costs and shutdown responsibilities. A missing laptop GPU is compatible with AWS training. Adapter RL requires local CUDA.

With authorization for host checks and downloads, run applicable checks. Skip adapter prefetch for other engines. Check revisions, licenses and disk space.

```bash
tt doctor tunedtensor.json --json
tt models prefetch tunedtensor.json --json
```

Only run the reviewed project when training is requested. Recheck changed inputs first. Keep the orchestrating computer running until artifacts return.

```bash
tt pipeline run --spec tunedtensor.json --json
```

For adapters use the returned `request.run_id` in place of RUN_ID. For foundation and decision models inspect the returned report path.

```bash
tt runs list --json
tt runs report RUN_ID --json
tt runs audit RUN_ID --json
```

Report held-out counts, baseline and candidate scores, failed gates and regressions. A successful process alone says little about model quality. Activation and serving require separate requests.
