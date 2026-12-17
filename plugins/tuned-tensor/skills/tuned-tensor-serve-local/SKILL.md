---
name: tuned-tensor-serve-local
description: Verify a local Tuned Tensor adapter, review its run and serve it through the local OpenAI-compatible API.
---

# Serve a local model

Find the exact run and model IDs. Inspect task quality and regression gates and verify the artifact before preparing the server. Substitute the reviewed identifiers for RUN_ID and MODEL_ID.

```bash
tt models list --json
tt runs report RUN_ID --json
tt models verify MODEL_ID --json
tt commands describe "serve" --json
tt serve MODEL_ID --print-command
```

AWS-trained adapters return to the local store. Serving uses the local host and needs compatible Linux and NVIDIA CUDA for the packaged vLLM runtime. Check the launch plan and port. Keep the loopback bind. Only expose a service on explicit request with appropriate authentication.

```bash
tt serve MODEL_ID
```

The server is long-running. Confirm readiness and the model ID before claiming success. Do not activate, switch, stop or restart another service without a request. Activation requires passing quality and general regression checks. Never relax thresholds to make a run eligible.
