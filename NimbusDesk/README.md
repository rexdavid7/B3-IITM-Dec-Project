# NimbusDesk Support Knowledge Pipeline

The [executed notebook](NimbusDesk.ipynb) follows six synthetic PDFs from intake to retrieval. Its input files match the small training pack in the detailed brief. Only PDFs enter the pipeline. The matching TXT files provide reference wording for the parser comparison.

[Explore the recorded cases](https://rexdavid7.github.io/B3-IITM-Dec-Project/) · [Open in Colab](https://colab.research.google.com/github/rexdavid7/B3-IITM-Dec-Project/blob/main/NimbusDesk/NimbusDesk.ipynb)

![Data flow from a scoped E03 question to the two-page diagnostic procedure](https://raw.githubusercontent.com/rexdavid7/B3-IITM-Dec-Project/main/assets/data-flow.svg)

## Recorded cloud run

All [17 evidence checks](results.md) passed across the 13 questions. Pinecone returned the expected 18 vector IDs. The unverified memo contributed none. LlamaExtract agreed with the explicit labels on all five accepted documents. On the Enterprise SLA, four lines needed HTML table tags removed for comparison. All ten checked lines then matched the reference.

The saved notebook shows the live run. Copy the folder before rerunning it if you want to preserve the recorded results. A new run replaces the output files.

## Run in Colab

1. Place this folder under My Drive as **NimbusDesk**. Open **NimbusDesk.ipynb** in Google Colab.
2. Run all cells in order. Both cloud switches default to false, so the local MiniLM pipeline can run without keys. Drive access and a model download are required on the first Colab run.
3. To repeat the cloud evaluation, add **LLAMA_CLOUD_API_KEY** and **PINECONE_API_KEY** in Colab Secrets and grant this notebook access. Keep values out of the cells. Set **RUN_LLAMA** and **RUN_PINECONE** to true, then rerun from the top. The Llama stage uses one approved two-page SLA for parsing and five approved documents for extraction. Unchanged cloud outputs are cached privately. Cloud calls can use credits.
4. Review parser differences, extraction disagreements, namespace count and Q1–Q13 results. Save the executed notebook with its outputs. Leave private caches and credentials out of the submission.

The target is an isolated 384-dimensional cosine index named **nimbusdesk-support-mini**, namespace **six-pdf-v1**. The notebook can create it when the key has permission and serverless capacity is available. No key is needed for the public MiniLM weights.

## Run locally

Use Python 3.11 or newer. In a virtual environment at the repository root, run `python -m pip install -r requirements.txt` and then `python -m jupyterlab NimbusDesk/NimbusDesk.ipynb`. Run the cells in order. The first run downloads the pinned MiniLM model. Later runs use its local cache.

For cloud runs, set the same two keys as environment variables or place them in a private `.secrets.toml` at the repository root. Both cloud switches default to False. Keep secrets and cloud caches out of version control.

## Evidence checklist

| Detailed brief | Where to check |
|---|---|
| Preparation steps 1–4 | Folder discovery, quarantine signals, parser comparison and protected-token assertions |
| Steps 5–6 | Four splitters and section parents with page-local parts |
| Steps 7–10 | Label extraction, cloud comparison, child inheritance and validated enrichment |
| Step 11 | Three reviewed examples and the saved parent, child and quarantine files |
| Vector steps 4–6 | Reload from disk, normalized embeddings, flat metadata, optional upsert and read-back |
| Q1–Q13 | [Results](results.md) and [full evidence](retrieval_results.json) with scores, filters, page ranges and expanded parents |

The 17 runs separate each year in Q2 and Q11, the two unsupported requests in Q10, and the two labelled alternatives in Q13. The acceptance tests check scope and required phrases in retrieved or expanded evidence. Some scopes contain fewer than five passages, so the results should not be generalized to a larger corpus. The first lines of the results table identify which cloud stages actually ran.
